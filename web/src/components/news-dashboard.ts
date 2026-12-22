import "@material/web/button/outlined-button.js";
import "@material/web/progress/linear-progress.js";
import "./edition-calendar";
import "./edition-summary";
import "./news-card";

import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import {
  ApiError,
  getActiveNews,
  getCalendar,
  getEdition,
  listEditions,
} from "../api";
import { isRecentMonth } from "../calendar";
import { ACTIVE_NEWS_ID, ALL_EDITIONS_ID, formatDateTime } from "../format";
import type {
  ActiveNewsItem,
  DisplayNewsItem,
  Edition,
  EditionIndexEntry,
} from "../types";
import type { EditionSelectDetail, MonthRequestDetail } from "./edition-calendar";
import styles from "./news-dashboard.css?inline";

const FEED_PAGE_SIZE = 5;

function toMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

@customElement("news-dashboard")
export class NewsDashboard extends LitElement {
  /** Currently valid news items shown in the default view. */
  @state()
  private activeItems: readonly ActiveNewsItem[] = [];

  @state()
  private activeLoaded = false;

  @state()
  private loadingActive = false;

  /** Loaded editions with full bodies. Immutable after creation, so never refetched. */
  @state()
  private editionsById: ReadonlyMap<string, Edition> = new Map();

  /** Contiguous edition IDs loaded from newest downward for "show all" view. */
  @state()
  private feedIds: readonly string[] = [];

  /** Cursor for the next page of feedIds; empty string when all editions are loaded. */
  @state()
  private nextPageToken = "";

  @state()
  private feedLoaded = false;

  @state()
  private months: ReadonlyMap<string, readonly EditionIndexEntry[]> = new Map();

  @state()
  private failedMonths: ReadonlySet<string> = new Set();

  /** ACTIVE_NEWS_ID (default), ALL_EDITIONS_ID, or a specific edition ID. */
  @state()
  private selectedEditionId: string = ACTIVE_NEWS_ID;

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
    void this.loadActiveNews();
  }

  private get latestEditionId(): string | null {
    return this.feedIds[0] ?? null;
  }

  private get showActive(): boolean {
    return this.selectedEditionId === ACTIVE_NEWS_ID;
  }

  private get showAll(): boolean {
    return this.selectedEditionId === ALL_EDITIONS_ID;
  }

  private getFeed(): Edition[] {
    return this.feedIds.flatMap((id) => this.editionsById.get(id) ?? []);
  }

  private getSelectedEditions(): Edition[] {
    if (this.showAll) return this.getFeed();
    if (this.showActive) return [];
    const ed = this.editionsById.get(this.selectedEditionId);
    return ed ? [ed] : [];
  }

  private storeEditions(editions: readonly Edition[]): void {
    const next = new Map(this.editionsById);
    for (const ed of editions) next.set(ed.editionId, ed);
    this.editionsById = next;
  }

  /** Fetches currently valid items for the default view. */
  private async loadActiveNews(): Promise<void> {
    if (this.loadingActive) return;
    this.loadingActive = true;
    this.errorMessage = "";
    try {
      const data = await getActiveNews();
      this.activeItems = data.items;
      this.activeLoaded = true;
      this.fetchedAt = data.fetchedAt;
    } catch (err: unknown) {
      if (this.showActive) {
        this.errorMessage = toMessage(err);
      }
    } finally {
      this.loadingActive = false;
    }
  }

  /** Loads the first page of the "show all" feed on demand. */
  private async loadInitialFeed(): Promise<void> {
    if (this.loadingMore || this.feedLoaded) return;
    this.loadingMore = true;
    this.errorMessage = "";
    this.moreErrorMessage = "";
    try {
      const data = await listEditions(FEED_PAGE_SIZE);
      this.storeEditions(data.editions);
      this.feedIds = data.editions.map((ed) => ed.editionId);
      this.nextPageToken = data.nextPageToken;
      this.feedLoaded = true;
      this.fetchedAt = data.fetchedAt;
    } catch (err: unknown) {
      if (this.showAll) {
        this.errorMessage = toMessage(err);
      }
    } finally {
      this.loadingMore = false;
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
    if (editionId === ACTIVE_NEWS_ID) {
      void this.loadActiveNews();
      return;
    }
    if (editionId === ALL_EDITIONS_ID) {
      if (!this.feedLoaded) {
        void this.loadInitialFeed();
      }
      return;
    }
    void this.loadEdition(editionId);
  }

  private handleMonthRequest(event: CustomEvent<MonthRequestDetail>): void {
    void this.loadMonth(event.detail.month);
  }

  private get loading(): boolean {
    return (
      this.loadingActive || this.loadingMore || this.loadingEditionId !== null
    );
  }

  private getBannerState(): { message: string; isError: boolean } | null {
    if (this.errorMessage) {
      return { message: `読み込みエラー: ${this.errorMessage}`, isError: true };
    }
    if (this.showActive) {
      if (this.loadingActive && !this.activeLoaded) {
        return { message: "ニュースを読み込み中...", isError: false };
      }
      if (this.activeLoaded && this.activeItems.length === 0) {
        return {
          message:
            "現在有効なニュースはありません。カレンダーから過去のエディションを表示できます。",
          isError: false,
        };
      }
      return null;
    }

    const editions = this.getSelectedEditions();
    const hasItems = editions.some((ed) => (ed.items ?? []).length > 0);
    const waiting = this.showAll
      ? this.loadingMore && !hasItems
      : this.loadingEditionId !== null;
    if (waiting) {
      return { message: "ニュースを読み込み中...", isError: false };
    }
    if (this.showAll && this.feedLoaded && this.feedIds.length === 0) {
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
    if (!this.showAll || !this.feedLoaded) return nothing;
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
    const selectedEditions = this.getSelectedEditions();
    const items: DisplayNewsItem[] = this.showActive
      ? [...this.activeItems]
      : selectedEditions.flatMap((ed) =>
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
              .selectedEditionId=${this.selectedEditionId}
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
          .activeCount=${this.showActive && this.activeLoaded
            ? this.activeItems.length
            : null}
          .edition=${!this.showActive && !this.showAll
            ? selectedEditions[0]
            : undefined}
          .feed=${this.showAll ? selectedEditions : null}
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
                ?showEditionTag=${this.showActive || this.showAll}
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
