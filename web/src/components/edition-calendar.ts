import "@material/web/button/outlined-button.js";
import "@material/web/button/text-button.js";
import "@material/web/elevation/elevation.js";
import "@material/web/icon/icon.js";
import "@material/web/iconbutton/icon-button.js";

import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  extractEditionDate,
  extractEditionSlotLabel,
  getMonthCalendarCells,
  getTodayDateKey,
  groupEditionsByDate,
  parseDateKey,
  toMonthKey,
} from "../calendar";
import { ACTIVE_NEWS_ID, ALL_EDITIONS_ID, formatEditionLabel } from "../format";
import type { EditionIndexEntry } from "../types";
import styles from "./edition-calendar.css?inline";

export interface EditionSelectDetail {
  editionId: string;
}

export interface MonthRequestDetail {
  /** YYYY-MM */
  month: string;
}

@customElement("edition-calendar")
export class EditionCalendar extends LitElement {
  /** Loaded entries keyed by month (YYYY-MM). Missing keys have not been fetched yet. */
  @property({ attribute: false })
  months: ReadonlyMap<string, readonly EditionIndexEntry[]> = new Map();

  /** Article counts for editions whose body has been loaded. Unloaded editions omit the count. */
  @property({ attribute: false })
  itemCounts: ReadonlyMap<string, number> = new Map();

  /** Currently displayed edition ID, ALL_EDITIONS_ID, or null before initial load completes. */
  @property({ type: String })
  selectedEditionId: string | null = null;

  /** Used to choose the initial month when opening the calendar in "show all" mode. */
  @property({ type: String })
  latestEditionId: string | null = null;

  /** Months (YYYY-MM) that failed to load. */
  @property({ attribute: false })
  failedMonths: ReadonlySet<string> = new Set();

  @state()
  private open = false;

  @state()
  private viewYear = new Date().getFullYear();

  @state()
  private viewMonth = new Date().getMonth();

  static override styles = unsafeCSS(styles);

  private readonly handleDocumentClick = (event: MouseEvent): void => {
    if (!this.open) return;
    if (!event.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === "Escape" && this.open) {
      this.open = false;
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("click", this.handleDocumentClick);
    document.addEventListener("keydown", this.handleKeyDown);
  }

  override disconnectedCallback(): void {
    document.removeEventListener("click", this.handleDocumentClick);
    document.removeEventListener("keydown", this.handleKeyDown);
    super.disconnectedCallback();
  }

  private countSuffix(editionId: string, status?: string): string {
    const count =
      this.itemCounts.get(editionId) ?? (status === "empty" ? 0 : undefined);
    return count === undefined ? "" : ` (${count})`;
  }

  private getTriggerLabel(): string {
    const id = this.selectedEditionId;
    if (!id) return "エディションなし";
    if (id === ACTIVE_NEWS_ID) return "現在有効";
    if (id === ALL_EDITIONS_ID) return "すべて";
    return `${formatEditionLabel(id)}${this.countSuffix(id)}`;
  }

  private syncMonthToSelected(): void {
    const id =
      this.selectedEditionId === ACTIVE_NEWS_ID ||
      this.selectedEditionId === ALL_EDITIONS_ID
        ? this.latestEditionId
        : this.selectedEditionId;
    if (!id) return;
    const dateKey = extractEditionDate({ editionId: id, createdAt: "" });
    if (!dateKey) return;
    const parsed = parseDateKey(dateKey);
    if (!parsed) return;
    this.viewYear = parsed.year;
    this.viewMonth = parsed.month;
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

  private toggleOpen(): void {
    this.open = !this.open;
    if (this.open) {
      this.syncMonthToSelected();
      this.requestViewMonth();
    }
  }

  private prevMonth(): void {
    if (this.viewMonth === 0) {
      this.viewYear -= 1;
      this.viewMonth = 11;
    } else {
      this.viewMonth -= 1;
    }
    this.requestViewMonth();
  }

  private nextMonth(): void {
    if (this.viewMonth === 11) {
      this.viewYear += 1;
      this.viewMonth = 0;
    } else {
      this.viewMonth += 1;
    }
    this.requestViewMonth();
  }

  override render() {
    const disabled = this.selectedEditionId === null;
    const monthKey = toMonthKey(this.viewYear, this.viewMonth);
    const entries = this.months.get(monthKey);
    const failed = this.failedMonths.has(monthKey);
    const byDate = groupEditionsByDate(entries ?? []);
    const selectedId =
      this.selectedEditionId === ACTIVE_NEWS_ID ||
      this.selectedEditionId === ALL_EDITIONS_ID
        ? null
        : this.selectedEditionId;
    const selectedDateKey = selectedId
      ? extractEditionDate({ editionId: selectedId, createdAt: "" })
      : null;
    const todayKey = getTodayDateKey();
    const cells = getMonthCalendarCells(this.viewYear, this.viewMonth);
    const dayEditions = selectedDateKey
      ? (byDate.get(selectedDateKey) ?? [])
      : [];

    return html`
      <md-outlined-button
        class="picker-btn"
        type="button"
        ?disabled=${disabled}
        aria-haspopup="dialog"
        aria-expanded=${String(this.open)}
        @click=${this.toggleOpen}
      >
        <md-icon slot="icon">calendar_month</md-icon>
        ${this.getTriggerLabel()}
      </md-outlined-button>

      ${this.open
        ? html`
            <div
              class="popover"
              role="dialog"
              aria-label="エディションカレンダー"
            >
              <md-elevation></md-elevation>
              <div class="cal-header">
                <md-icon-button
                  type="button"
                  aria-label="前の月"
                  @click=${this.prevMonth}
                >
                  <md-icon>chevron_left</md-icon>
                </md-icon-button>
                <span class="cal-month-label">
                  ${this.viewYear}年 ${this.viewMonth + 1}月
                </span>
                <md-icon-button
                  type="button"
                  aria-label="次の月"
                  @click=${this.nextMonth}
                >
                  <md-icon>chevron_right</md-icon>
                </md-icon-button>
              </div>

              <div class="cal-weekdays" aria-hidden="true">
                <span>日</span>
                <span>月</span>
                <span>火</span>
                <span>水</span>
                <span>木</span>
                <span>金</span>
                <span>土</span>
              </div>

              <div class="cal-days">
                ${cells.map((cell) => {
                  if (!cell.inCurrentMonth) {
                    return html`<span class="cal-day-spacer"></span>`;
                  }
                  const editionsForDay = byDate.get(cell.dateKey);
                  const hasEditions = Boolean(
                    editionsForDay && editionsForDay.length > 0
                  );
                  const isSelected = cell.dateKey === selectedDateKey;
                  const isToday = cell.dateKey === todayKey;
                  const classes = [
                    "cal-day",
                    hasEditions ? "has-edition" : "",
                    isSelected ? "selected" : "",
                    isToday ? "today" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return html`
                    <button
                      type="button"
                      class=${classes}
                      ?disabled=${!hasEditions}
                      aria-label=${cell.dateKey}
                      @click=${() => {
                        const latestForDay =
                          editionsForDay?.[editionsForDay.length - 1];
                        if (!latestForDay) return;
                        this.emitSelect(latestForDay.editionId);
                        if (editionsForDay.length === 1) {
                          this.open = false;
                        }
                      }}
                    >
                      <span>${cell.day}</span>
                      ${hasEditions
                        ? html`<span
                            class="cal-day-dot"
                            aria-hidden="true"
                          ></span>`
                        : nothing}
                    </button>
                  `;
                })}
              </div>

              ${failed
                ? html`<p class="cal-status" role="status">
                    この月を読み込めませんでした。
                    <button
                      type="button"
                      class="cal-slot-btn"
                      @click=${this.requestViewMonth}
                    >
                      再試行
                    </button>
                  </p>`
                : !entries
                  ? html`<p class="cal-status" role="status">読み込み中...</p>`
                  : nothing}

              ${selectedDateKey && dayEditions.length > 0
                ? html`
                    <div class="cal-slots">
                      <span class="cal-slots-title">
                        ${selectedDateKey} のエディション
                      </span>
                      <div class="cal-slots-row">
                        ${dayEditions.map((ed) => {
                          const isActive = ed.editionId === selectedId;
                          return html`
                            <button
                              type="button"
                              class=${`cal-slot-btn${isActive ? " active" : ""}`}
                              @click=${() => {
                                this.emitSelect(ed.editionId);
                                this.open = false;
                              }}
                            >
                              ${extractEditionSlotLabel(ed.editionId)}${this.countSuffix(ed.editionId, ed.status)}
                            </button>
                          `;
                        })}
                      </div>
                    </div>
                  `
                : nothing}

              <div class="cal-footer">
                <md-text-button
                  type="button"
                  @click=${() => {
                    this.emitSelect(ACTIVE_NEWS_ID);
                    this.open = false;
                  }}
                >
                  現在有効
                </md-text-button>
                <md-text-button
                  type="button"
                  @click=${() => {
                    this.emitSelect(ALL_EDITIONS_ID);
                    this.open = false;
                  }}
                >
                  すべて表示
                </md-text-button>
                <md-text-button
                  type="button"
                  @click=${() => {
                    this.open = false;
                  }}
                >
                  閉じる
                </md-text-button>
              </div>
            </div>
          `
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "edition-calendar": EditionCalendar;
  }
}
