import "@material/web/button/outlined-button.js";
import "@material/web/progress/linear-progress.js";
import "./edition-calendar";
import "./edition-summary";
import "./news-card";

import { LitElement, css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { ApiError, getCalendar, getEdition, listEditions } from "../api";
import { isRecentMonth } from "../calendar";
import { ALL_EDITIONS_ID, formatDateTime } from "../format";
import type { DisplayNewsItem, Edition, EditionIndexEntry } from "../types";
import type { EditionSelectDetail, MonthRequestDetail } from "./edition-calendar";

const INITIAL_PAGE_SIZE = 1;
const FEED_PAGE_SIZE = 5;

function toMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

@customElement("news-dashboard")
export class NewsDashboard extends LitElement {
  /** 本文を取得済みのエディション。作成後に変わらないので再取得しない。 */
  @state()
  private editionsById: ReadonlyMap<string, Edition> = new Map();

  /** 新しい順に連続して読み込んだエディションの ID。 */
  @state()
  private feedIds: readonly string[] = [];

  /** feedIds の続きのトークン。空文字なら最後まで読み込み済み。 */
  @state()
  private nextPageToken = "";

  @state()
  private months: ReadonlyMap<string, readonly EditionIndexEntry[]> = new Map();

  @state()
  private failedMonths: ReadonlySet<string> = new Set();

  /** null は「最新を表示」。初回取得が終わるまでも null。 */
  @state()
  private selectedEditionId: string | null = null;

  @state()
  private initialLoading = false;

  @state()
  private loadingEditionId: string | null = null;

  @state()
  private loadingMore = false;

  @state()
  private fetchedAt = "";

  @state()
  private errorMessage = "";

  @state()
  private moreErrorMessage = "";

  private readonly pendingMonths = new Set<string>();

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .container {
      max-width: 1120px;
      width: 100%;
      margin: 0 auto;
      padding: 0 20px;
      box-sizing: border-box;
    }

    .topbar {
      background: var(--md-sys-color-surface-container-lowest);
      border-bottom: 1px solid var(--md-sys-color-outline-variant);
      position: sticky;
      top: 0;
      z-index: 20;
    }

    .topbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding-top: 12px;
      padding-bottom: 12px;
      flex-wrap: wrap;
    }

    .loading-bar {
      width: 100%;
      display: block;
      --md-linear-progress-track-height: 3px;
      --md-linear-progress-active-indicator-height: 3px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-mark {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
      display: grid;
      place-items: center;
      font-size: 20px;
      flex-shrink: 0;
    }

    .brand h1 {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    .subtitle {
      margin: 0;
      font-size: 0.8rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .topbar-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .main-content {
      flex: 1;
      padding-top: 20px;
      padding-bottom: 48px;
    }

    .status-banner {
      margin-top: 18px;
      padding: 20px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-lowest);
      text-align: center;
      color: var(--md-sys-color-on-surface-variant);
    }

    .status-banner.error {
      background: var(--md-sys-color-error-container);
      border-color: var(--md-sys-color-error);
      color: var(--md-sys-color-on-error-container);
    }

    .news-grid {
      margin-top: 20px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 16px;
    }

    .feed-footer {
      margin-top: 24px;
      text-align: center;
      font-size: 0.85rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .footer {
      border-top: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-lowest);
      padding: 16px 0;
      font-size: 0.78rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .news-grid {
        grid-template-columns: 1fr;
      }
      .topbar-actions {
        width: 100%;
      }
      edition-calendar {
        width: 100%;
      }
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    void this.loadLatest();
  }

  private get latestEditionId(): string | null {
    return this.feedIds[0] ?? null;
  }

  private get showAll(): boolean {
    return this.selectedEditionId === ALL_EDITIONS_ID;
  }

  private getFeed(): Edition[] {
    return this.feedIds.flatMap((id) => this.editionsById.get(id) ?? []);
  }

  private getActiveEditions(): Edition[] {
    if (this.showAll) return this.getFeed();
    const id = this.selectedEditionId ?? this.latestEditionId;
    const ed = id ? this.editionsById.get(id) : undefined;
    return ed ? [ed] : [];
  }

  private storeEditions(editions: readonly Edition[]): void {
    const next = new Map(this.editionsById);
    for (const ed of editions) next.set(ed.editionId, ed);
    this.editionsById = next;
  }

  /** 初回表示。最新の 1 件だけを取得する。 */
  private async loadLatest(): Promise<void> {
    this.initialLoading = true;
    this.errorMessage = "";
    try {
      const data = await listEditions(INITIAL_PAGE_SIZE);
      this.storeEditions(data.editions);
      this.feedIds = data.editions.map((ed) => ed.editionId);
      this.nextPageToken = data.nextPageToken;
      this.fetchedAt = data.fetchedAt;
    } catch (err: unknown) {
      this.errorMessage = toMessage(err);
    } finally {
      this.initialLoading = false;
    }
  }

  /** 「すべて表示」の次のページを末尾に追加する。 */
  private async loadMore(): Promise<void> {
    if (this.loadingMore || !this.nextPageToken) return;
    this.loadingMore = true;
    this.moreErrorMessage = "";
    try {
      const data = await listEditions(FEED_PAGE_SIZE, this.nextPageToken);
      this.storeEditions(data.editions);
      this.feedIds = [
        ...new Set([...this.feedIds, ...data.editions.map((e) => e.editionId)]),
      ];
      this.nextPageToken = data.nextPageToken;
      this.fetchedAt = data.fetchedAt;
    } catch (err: unknown) {
      this.moreErrorMessage = toMessage(err);
    } finally {
      this.loadingMore = false;
    }
  }

  private async loadEdition(editionId: string): Promise<void> {
    if (this.editionsById.has(editionId)) return;
    this.loadingEditionId = editionId;
    try {
      const data = await getEdition(editionId);
      this.storeEditions([data.edition]);
      this.fetchedAt = data.fetchedAt;
    } catch (err: unknown) {
      // 応答を待つ間に別のエディションが選ばれていたら、古いエラーは出さない。
      if (this.selectedEditionId !== editionId) return;
      this.errorMessage =
        err instanceof ApiError && err.status === 404
          ? "このエディションは保存期間が過ぎたため表示できません。"
          : toMessage(err);
    } finally {
      if (this.loadingEditionId === editionId) this.loadingEditionId = null;
    }
  }

  private async loadMonth(month: string): Promise<void> {
    if (this.pendingMonths.has(month)) return;
    // 今月と先月は新しいエディションが増えうるので、開くたびに取り直す。
    if (this.months.has(month) && !isRecentMonth(month)) return;
    this.pendingMonths.add(month);
    this.failedMonths = new Set(
      [...this.failedMonths].filter((m) => m !== month)
    );
    try {
      const data = await getCalendar(month);
      this.months = new Map(this.months).set(month, data.editions);
    } catch {
      if (!this.months.has(month)) {
        this.failedMonths = new Set(this.failedMonths).add(month);
      }
    } finally {
      this.pendingMonths.delete(month);
    }
  }

  private handleEditionSelect(event: CustomEvent<EditionSelectDetail>): void {
    const { editionId } = event.detail;
    this.selectedEditionId = editionId;
    this.errorMessage = "";
    if (editionId === ALL_EDITIONS_ID) {
      // 初回は最新 1 件しかないので、1 ページ分を続けて読み込む。
      if (this.feedIds.length <= INITIAL_PAGE_SIZE) void this.loadMore();
      return;
    }
    void this.loadEdition(editionId);
  }

  private handleMonthRequest(event: CustomEvent<MonthRequestDetail>): void {
    void this.loadMonth(event.detail.month);
  }

  private get loading(): boolean {
    return (
      this.initialLoading || this.loadingMore || this.loadingEditionId !== null
    );
  }

  private getBannerState(): { message: string; isError: boolean } | null {
    if (this.errorMessage) {
      return { message: `読み込みエラー: ${this.errorMessage}`, isError: true };
    }
    const hasItems = this.getActiveEditions().some(
      (ed) => (ed.items ?? []).length > 0
    );
    const waiting = this.showAll
      ? this.loadingMore && !hasItems
      : this.initialLoading || this.loadingEditionId !== null;
    if (waiting) {
      return { message: "ニュースを読み込み中...", isError: false };
    }
    if (this.feedIds.length === 0) {
      return {
        message:
          "まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。",
        isError: false,
      };
    }
    if (!hasItems) {
      return { message: "表示できるニュースはありません。", isError: false };
    }
    return null;
  }

  private renderFeedFooter() {
    if (!this.showAll) return nothing;
    return html`
      <div class="feed-footer">
        ${this.moreErrorMessage
          ? html`<p role="alert">読み込みエラー: ${this.moreErrorMessage}</p>`
          : nothing}
        ${this.nextPageToken
          ? html`
              <md-outlined-button
                type="button"
                ?disabled=${this.loadingMore}
                @click=${this.loadMore}
              >
                ${this.loadingMore ? "読み込み中..." : "もっと見る"}
              </md-outlined-button>
            `
          : html`<p>すべて読み込みました。</p>`}
      </div>
    `;
  }

  override render() {
    const active = this.getActiveEditions();
    const items: DisplayNewsItem[] = active.flatMap((ed) =>
      (ed.items ?? []).map((item) => ({ ...item, editionId: ed.editionId }))
    );
    const banner = this.getBannerState();
    const itemCounts = new Map(
      [...this.editionsById].map(([id, ed]) => [id, (ed.items ?? []).length])
    );

    return html`
      <header class="topbar">
        <div class="container topbar-inner">
          <div class="brand">
            <div class="brand-mark" aria-hidden="true">☘</div>
            <div>
              <h1>Ireland News Dashboard</h1>
              <p class="subtitle">アイルランド生活ニュース・エディション一覧</p>
            </div>
          </div>
          <div class="topbar-actions">
            <edition-calendar
              .months=${this.months}
              .failedMonths=${this.failedMonths}
              .itemCounts=${itemCounts}
              .latestEditionId=${this.latestEditionId}
              .selectedEditionId=${this.selectedEditionId ??
              this.latestEditionId}
              @edition-select=${this.handleEditionSelect}
              @month-request=${this.handleMonthRequest}
            ></edition-calendar>
          </div>
        </div>
        ${this.loading
          ? html`<md-linear-progress
              indeterminate
              class="loading-bar"
            ></md-linear-progress>`
          : nothing}
      </header>

      <main class="container main-content">
        <edition-summary
          .edition=${this.showAll ? undefined : active[0]}
          .feed=${this.showAll ? active : null}
        ></edition-summary>

        ${banner
          ? html`
              <section
                class=${`status-banner${banner.isError ? " error" : ""}`}
                role="status"
              >
                ${banner.message}
              </section>
            `
          : nothing}

        <section class="news-grid" aria-label="ニュース一覧">
          ${repeat(
            items,
            (item) => `${item.editionId}/${item.id}`,
            (item) => html`
              <news-card
                .item=${item}
                ?showEditionTag=${this.showAll}
              ></news-card>
            `
          )}
        </section>
        ${this.renderFeedFooter()}
      </main>

      <footer class="footer">
        <div class="container footer-inner">
          <span>Ireland News Dashboard</span>
          <span>
            ${this.fetchedAt
              ? `最終取得: ${formatDateTime(this.fetchedAt, "Asia/Tokyo")} (JST)`
              : ""}
          </span>
        </div>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "news-dashboard": NewsDashboard;
  }
}
