import { LitElement, html, nothing, svg, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  extractEditionDate,
  extractEditionSlotLabel,
  getDublinYearMonth,
  getMonthCalendarCells,
  groupEditionsByDate,
  parseDateKey,
  toMonthKey,
} from "../calendar";
import { ACTIVE_NEWS_ID, ALL_EDITIONS_ID } from "../format";
import type { EditionIndexEntry } from "../types";
import styles from "./edition-calendar.css?inline";

export interface EditionSelectDetail {
  editionId: string;
}

export interface MonthRequestDetail {
  /** YYYY-MM */
  month: string;
}

const CHEVRON_LEFT_SVG = svg`
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <path d="M11 3 5 9l6 6" />
  </svg>
`;

const CHEVRON_RIGHT_SVG = svg`
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <path d="m7 3 6 6-6 6" />
  </svg>
`;

@customElement("edition-calendar")
export class EditionCalendar extends LitElement {
  /** Loaded entries keyed by month (YYYY-MM). Missing keys have not been fetched yet. */
  @property({ attribute: false })
  months: ReadonlyMap<string, readonly EditionIndexEntry[]> = new Map();

  /** Currently displayed edition ID, ACTIVE_NEWS_ID, or ALL_EDITIONS_ID. */
  @property({ type: String })
  selectedEditionId: string | null = null;

  /** Used to choose the initial month when opening from active/all view. */
  @property({ type: String })
  latestEditionId: string | null = null;

  /** Months (YYYY-MM) that failed to load. */
  @property({ attribute: false })
  failedMonths: ReadonlySet<string> = new Set();

  /** Label for the back button returning to the previous view. */
  @property({ type: String })
  backLabel = "いま有効なニュース";

  @state()
  private viewYear = getDublinYearMonth().year;

  @state()
  private viewMonth = getDublinYearMonth().month;

  @state()
  private pickedDateKey: string | null = null;

  static override styles = unsafeCSS(styles);

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      this.emitClose();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.syncMonthToSelected();
    this.requestViewMonth();
    document.addEventListener("keydown", this.handleKeyDown);
  }

  override disconnectedCallback(): void {
    document.removeEventListener("keydown", this.handleKeyDown);
    super.disconnectedCallback();
  }

  private syncMonthToSelected(): void {
    const isSpecific =
      this.selectedEditionId !== null &&
      this.selectedEditionId !== ACTIVE_NEWS_ID &&
      this.selectedEditionId !== ALL_EDITIONS_ID;
    const id = isSpecific ? this.selectedEditionId : this.latestEditionId;
    if (!id) {
      const dublin = getDublinYearMonth();
      this.viewYear = dublin.year;
      this.viewMonth = dublin.month;
      this.pickedDateKey = null;
      return;
    }
    const dateKey = extractEditionDate({ editionId: id, createdAt: "" });
    if (!dateKey) return;
    const parsed = parseDateKey(dateKey);
    if (!parsed) return;
    this.viewYear = parsed.year;
    this.viewMonth = parsed.month;
    if (isSpecific) {
      this.pickedDateKey = dateKey;
    }
  }

  private emitClose(): void {
    this.dispatchEvent(
      new CustomEvent("calendar-close", {
        bubbles: true,
        composed: true,
      })
    );
  }

  private emitSelect(editionId: string): void {
    this.dispatchEvent(
      new CustomEvent<EditionSelectDetail>("edition-select", {
        detail: { editionId },
        bubbles: true,
        composed: true,
      })
    );
  }

  private requestViewMonth(): void {
    this.dispatchEvent(
      new CustomEvent<MonthRequestDetail>("month-request", {
        detail: { month: toMonthKey(this.viewYear, this.viewMonth) },
        bubbles: true,
        composed: true,
      })
    );
  }

  private prevMonth(): void {
    if (this.viewMonth === 0) {
      this.viewYear -= 1;
      this.viewMonth = 11;
    } else {
      this.viewMonth -= 1;
    }
    this.pickedDateKey = null;
    this.requestViewMonth();
  }

  private nextMonth(): void {
    if (this.viewMonth === 11) {
      this.viewYear += 1;
      this.viewMonth = 0;
    } else {
      this.viewMonth += 1;
    }
    this.pickedDateKey = null;
    this.requestViewMonth();
  }

  private resolveActiveDateKey(
    byDate: Map<string, EditionIndexEntry[]>
  ): string | null {
    if (this.pickedDateKey && byDate.has(this.pickedDateKey)) {
      return this.pickedDateKey;
    }
    if (byDate.size === 0) {
      return null;
    }
    const sortedKeys = [...byDate.keys()].sort();
    return sortedKeys[sortedKeys.length - 1] ?? null;
  }

  private formatSelectedDateHeading(dateKey: string): string {
    const parsed = parseDateKey(dateKey);
    if (!parsed) return `${dateKey}のニュース`;
    return `${parsed.month + 1}月${parsed.day}日のニュース`;
  }

  override render() {
    const monthKey = toMonthKey(this.viewYear, this.viewMonth);
    const entries = this.months.get(monthKey);
    const failed = this.failedMonths.has(monthKey);
    const byDate = groupEditionsByDate(entries ?? []);
    const cells = getMonthCalendarCells(this.viewYear, this.viewMonth);
    const activeDateKey = this.resolveActiveDateKey(byDate);
    const dayEditions = activeDateKey ? (byDate.get(activeDateKey) ?? []) : [];

    return html`
      <div class="calendar">
        <div class="cal-head">
          <button type="button" @click=${this.emitClose}>
            ${CHEVRON_LEFT_SVG}${this.backLabel}
          </button>
          <h1>日付で探す</h1>
        </div>

        <main class="sheet">
          <div class="month-row">
            <h2>${this.viewYear}年${this.viewMonth + 1}月</h2>
            <div class="steps">
              <button
                type="button"
                aria-label="前の月"
                @click=${this.prevMonth}
              >
                ${CHEVRON_LEFT_SVG}
              </button>
              <button
                type="button"
                aria-label="次の月"
                @click=${this.nextMonth}
              >
                ${CHEVRON_RIGHT_SVG}
              </button>
            </div>
          </div>

          <div class="week" aria-hidden="true">
            <span>日</span>
            <span>月</span>
            <span>火</span>
            <span>水</span>
            <span>木</span>
            <span>金</span>
            <span>土</span>
          </div>

          <div class="days">
            ${cells.map((cell) => {
              if (!cell.inCurrentMonth) {
                return html`<span></span>`;
              }
              const editionsForDay = byDate.get(cell.dateKey);
              const hasEditions = Boolean(
                editionsForDay && editionsForDay.length > 0
              );
              const isSelected = cell.dateKey === activeDateKey;
              return html`
                <button
                  type="button"
                  data-date=${cell.dateKey}
                  aria-label=${`${this.viewMonth + 1}月${cell.day}日${hasEditions ? "" : " ニュースなし"}`}
                  aria-pressed=${String(isSelected)}
                  ?disabled=${!hasEditions}
                  @click=${() => {
                    if (!hasEditions) return;
                    this.pickedDateKey = cell.dateKey;
                  }}
                >
                  ${cell.day}
                </button>
              `;
            })}
          </div>

          ${failed
            ? html`
                <p class="cal-status error" role="status">
                  <span>この月を読み込めませんでした。</span>
                  <button
                    type="button"
                    class="retry-btn"
                    @click=${this.requestViewMonth}
                  >
                    再試行
                  </button>
                </p>
              `
            : !entries
              ? html`<p class="cal-status" role="status">読み込み中...</p>`
              : byDate.size === 0
                ? html`<p class="cal-status" role="status">
                    この月のニュースはありません。
                  </p>`
                : nothing}

          ${activeDateKey && dayEditions.length > 0
            ? html`
                <h2 class="slots-title">
                  ${this.formatSelectedDateHeading(activeDateKey)}
                </h2>
                <div class="slots">
                  ${dayEditions.map(
                    (ed) => html`
                      <button
                        type="button"
                        @click=${() => {
                          this.emitSelect(ed.editionId);
                        }}
                      >
                        ${extractEditionSlotLabel(ed.editionId)}
                      </button>
                    `
                  )}
                </div>
              `
            : nothing}
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "edition-calendar": EditionCalendar;
  }
}
