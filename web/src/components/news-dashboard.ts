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
import {
  ACTIVE_NEWS_ID,
  ALL_EDITIONS_ID,
  findNewestEditionId,
  formatEditionHeading,
  formatEditionUpdatedText,
  normalizePriority,
} from "../format";
import type { ActiveNewsItem, Edition, EditionIndexEntry } from "../types";
import type {
  EditionSelectDetail,
  MonthRequestDetail,
} from "./edition-calendar";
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

  /** Inline calendar view state. */
  @state()
  private calendarOpen = false;

  @state()
  private loadingEditionId: string | null = null;

  @state()
  private loadingMore = false;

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
    return this.feedIds[0] ?? findNewestEditionId(this.activeItems);
  }

  private get showActive(): boolean {
    return this.selectedEditionId === ACTIVE_NEWS_ID;
  }

  private get showAll(): boolean {
    return this.selectedEditionId === ALL_EDITIONS_ID;
  }

  private get showSingleEdition(): boolean {
    return !this.calendarOpen && !this.showActive && !this.showAll;
  }

  private get isActiveView(): boolean {
    return !this.calendarOpen && this.showActive;
  }

  private get isAllView(): boolean {
    return !this.calendarOpen && this.showAll;
  }

  private get isCalendarTabCurrent(): boolean {
    return this.calendarOpen || this.showSingleEdition;
  }

  private getFeed(): Edition[] {
    return this.feedIds.flatMap((id) => this.editionsById.get(id) ?? []);
  }

  private getSelectedEdition(): Edition | undefined {
    if (this.showActive || this.showAll) return undefined;
    return this.editionsById.get(this.selectedEditionId);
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

  private selectEdition(editionId: string): void {
    this.calendarOpen = false;
    this.selectedEditionId = editionId;
    this.errorMessage = "";
    window.scrollTo(0, 0);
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

  private openCalendar(): void {
    this.calendarOpen = true;
    this.errorMessage = "";
    window.scrollTo(0, 0);
  }

  private handleEditionSelect(event: CustomEvent<EditionSelectDetail>): void {
    this.selectEdition(event.detail.editionId);
  }

  private handleMonthRequest(event: CustomEvent<MonthRequestDetail>): void {
    void this.loadMonth(event.detail.month);
  }

  private get loading(): boolean {
    return (
      this.loadingActive || this.loadingMore || this.loadingEditionId !== null
    );
  }

  private renderSidebar(updatedText: string) {
    return html`
      <header class="side">
        ${this.isActiveView
          ? html`<h1 class="brand">アイルランドニュース</h1>`
          : html`<div class="brand">アイルランドニュース</div>`}
        ${updatedText
          ? html`<div class="updated">${updatedText}</div>`
          : nothing}
        <nav class="views" aria-label="表示の切り替え">
          <button
            type="button"
            aria-current=${this.isActiveView ? "page" : nothing}
            @click=${() => this.selectEdition(ACTIVE_NEWS_ID)}
          >
            いま有効
          </button>
          <button
            type="button"
            aria-current=${this.isAllView ? "page" : nothing}
            @click=${() => this.selectEdition(ALL_EDITIONS_ID)}
          >
            すべて
          </button>
          <button
            type="button"
            aria-current=${this.isCalendarTabCurrent ? "page" : nothing}
            @click=${this.openCalendar}
          >
            日付で探す
          </button>
        </nav>
      </header>
    `;
  }

  private renderFeedFooter() {
    if (!this.showAll || !this.feedLoaded || this.feedIds.length === 0) {
      return nothing;
    }
    return html`
      <div class="feed-footer">
        ${this.moreErrorMessage
          ? html`<p class="more-error" role="alert">
              読み込みエラー: ${this.moreErrorMessage}
            </p>`
          : nothing}
        ${this.nextPageToken
          ? html`
              <md-outlined-button
                type="button"
                class="more-btn"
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

  private renderActiveMain(now: Date) {
    if (this.errorMessage) {
      return html`
        <section class="status-banner error" role="alert">
          読み込みエラー: ${this.errorMessage}
        </section>
      `;
    }
    if (this.loadingActive && !this.activeLoaded) {
      return html`
        <section class="status-banner" role="status">
          ニュースを読み込み中...
        </section>
      `;
    }
    if (this.activeLoaded && this.activeItems.length === 0) {
      return html`
        <section class="empty-state" role="status">
          <p>現在有効なニュースはありません。</p>
          <button
            type="button"
            class="outline-btn"
            @click=${this.openCalendar}
          >
            日付で探す
          </button>
        </section>
      `;
    }

    const top = this.activeItems
      .filter((item) => normalizePriority(item.priority) === 1)
      .slice(0, 3);
    const topSet = new Set(top);
    const rest = this.activeItems.filter((item) => !topSet.has(item));

    return html`
      ${top.length > 0
        ? html`
            <section class="notice">
              <h2>先に確認したいこと</h2>
              ${repeat(
                top,
                (item) => `${item.editionId}/${item.id}`,
                (item) => html`
                  <news-card
                    .item=${item}
                    .now=${now}
                    featured
                  ></news-card>
                `
              )}
            </section>
          `
        : nothing}
      ${rest.length > 0
        ? html`
            <h2 class="section-title">
              ${top.length > 0 ? "そのほかのニュース" : "いま有効なニュース"}
            </h2>
            ${repeat(
              rest,
              (item) => `${item.editionId}/${item.id}`,
              (item) => html`
                <news-card .item=${item} .now=${now}></news-card>
              `
            )}
          `
        : nothing}
    `;
  }

  private renderAllMain(feed: readonly Edition[], now: Date) {
    if (this.errorMessage) {
      return html`
        <section class="status-banner error" role="alert">
          読み込みエラー: ${this.errorMessage}
        </section>
      `;
    }
    const editionsWithItems = feed.filter((ed) => (ed.items ?? []).length > 0);
    if (this.loadingMore && editionsWithItems.length === 0) {
      return html`
        <section class="status-banner" role="status">
          ニュースを読み込み中...
        </section>
      `;
    }
    if (this.feedLoaded && this.feedIds.length === 0) {
      return html`
        <section class="status-banner" role="status">
          まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。
        </section>
      `;
    }
    if (this.feedLoaded && editionsWithItems.length === 0) {
      return html`
        <section class="status-banner" role="status">
          表示できるニュースはありません。
        </section>
      `;
    }

    return html`
      ${editionsWithItems.map(
        (ed) => html`
          <section class="edition">
            <h2>${formatEditionHeading(ed.editionId, now)}</h2>
            ${repeat(
              ed.items ?? [],
              (item) => `${ed.editionId}/${item.id}`,
              (item) => html`
                <news-card
                  .item=${{ ...item, editionId: ed.editionId }}
                  .now=${now}
                ></news-card>
              `
            )}
          </section>
        `
      )}
      ${this.renderFeedFooter()}
    `;
  }

  private renderSingleEditionMain(edition: Edition | undefined, now: Date) {
    if (this.errorMessage) {
      return html`
        <section class="status-banner error" role="alert">
          読み込みエラー: ${this.errorMessage}
        </section>
      `;
    }
    if (this.loadingEditionId !== null && !edition) {
      return html`
        <section class="status-banner" role="status">
          ニュースを読み込み中...
        </section>
      `;
    }
    const items = edition?.items ?? [];
    if (items.length === 0) {
      return html`
        <section class="status-banner" role="status">
          表示できるニュースはありません。
        </section>
      `;
    }
    const editionId = edition?.editionId ?? this.selectedEditionId;

    return html`
      <div class="list">
        ${repeat(
          items,
          (item) => `${editionId}/${item.id}`,
          (item) => html`
            <news-card
              .item=${{ ...item, editionId }}
              .now=${now}
            ></news-card>
          `
        )}
      </div>
    `;
  }

  override render() {
    const now = new Date();
    const newestActiveEditionId = findNewestEditionId(this.activeItems);
    const updatedText = newestActiveEditionId
      ? formatEditionUpdatedText(newestActiveEditionId)
      : "";
    const feed = this.isAllView ? this.getFeed() : [];
    const selectedEdition = this.showSingleEdition
      ? this.getSelectedEdition()
      : undefined;

    return html`
      ${this.loading
        ? html`<md-linear-progress
            indeterminate
            class="loading-bar"
          ></md-linear-progress>`
        : nothing}

      <div class="page">
        ${this.renderSidebar(updatedText)}

        <main class="main">
          ${this.calendarOpen
            ? html`
                <h1 class="view-title">日付で探す</h1>
                <edition-calendar
                  .months=${this.months}
                  .failedMonths=${this.failedMonths}
                  .latestEditionId=${this.latestEditionId}
                  .selectedEditionId=${this.selectedEditionId}
                  @edition-select=${this.handleEditionSelect}
                  @month-request=${this.handleMonthRequest}
                ></edition-calendar>
              `
            : this.showActive
              ? this.renderActiveMain(now)
              : this.showAll
                ? html`
                    <h1 class="view-title">すべてのニュース</h1>
                    ${this.renderAllMain(feed, now)}
                  `
                : html`
                    <h1 class="view-title">
                      ${formatEditionHeading(this.selectedEditionId, now)}
                    </h1>
                    <edition-summary .edition=${selectedEdition}></edition-summary>
                    ${this.renderSingleEditionMain(selectedEdition, now)}
                  `}
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "news-dashboard": NewsDashboard;
  }
}
