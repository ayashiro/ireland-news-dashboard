import "@material/web/button/outlined-button.js";
import "@material/web/progress/linear-progress.js";
import "./edition-calendar";
import "./edition-summary";
import "./news-card";

import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { ApiError, getCalendar, getEdition, listEditions } from "../api";
import { isRecentMonth } from "../calendar";
import { ALL_EDITIONS_ID, formatDateTime } from "../format";
import type { DisplayNewsItem, Edition, EditionIndexEntry } from "../types";
import type { EditionSelectDetail, MonthRequestDetail } from "./edition-calendar";
import styles from "./news-dashboard.css?inline";

const INITIAL_PAGE_SIZE = 1;
const FEED_PAGE_SIZE = 5;

function toMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

@customElement("news-dashboard")
export class NewsDashboard extends LitElement {
  /** Loaded editions with full bodies. Immutable after creation, so never refetched. */
  @state()
  private editionsById: ReadonlyMap<string, Edition> = new Map();

  /** Contiguous edition IDs loaded from newest downward. */
  @state()
  private feedIds: readonly string[] = [];

  /** Cursor for the next page of feedIds; empty string when all editions are loaded. */
  @state()
  private nextPageToken = "";

  @state()
  private months: ReadonlyMap<string, readonly EditionIndexEntry[]> = new Map();

  @state()
  private failedMonths: ReadonlySet<string> = new Set();

  /** null displays the latest edition (also used before the initial load completes). */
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

  static override styles = unsafeCSS(styles);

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

  /** Initial load: fetches only the latest single edition. */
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

  /** Appends the next page of editions to the "show all" feed. */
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
      // Suppress stale errors if the user switched to another edition while waiting.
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
    // Refetch current and previous month on open because new editions may have arrived.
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
      // Only the latest edition is loaded initially, so fetch the first additional page.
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
