import "@material/web/button/outlined-button.js";
import "@material/web/button/text-button.js";
import "@material/web/elevation/elevation.js";
import "@material/web/icon/icon.js";
import "@material/web/iconbutton/icon-button.js";

import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  extractEditionDate,
  extractEditionSlotLabel,
  getMonthCalendarCells,
  getTodayDateKey,
  groupEditionsByDate,
  parseDateKey,
} from "../calendar";
import { ALL_EDITIONS_ID, formatEditionLabel } from "../format";
import type { Edition } from "../types";

export interface EditionSelectDetail {
  editionId: string;
}

@customElement("edition-calendar")
export class EditionCalendar extends LitElement {
  @property({ attribute: false })
  editions: readonly Edition[] = [];

  @property({ type: String })
  selectedEditionId: string | null = null;

  @state()
  private open = false;

  @state()
  private viewYear = new Date().getFullYear();

  @state()
  private viewMonth = new Date().getMonth();

  static override styles = css`
    :host {
      display: block;
      position: relative;
    }

    .picker-btn {
      --md-outlined-button-container-shape: 12px;
      width: 100%;
    }

    .popover {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 320px;
      background: var(--md-sys-color-surface-container-lowest);
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: 20px;
      padding: 12px 14px 8px;
      z-index: 40;
      --md-elevation-level: 3;
    }

    .cal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .cal-month-label {
      font-size: 0.94rem;
      font-weight: 600;
      color: var(--md-sys-color-on-surface);
    }

    .cal-weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      text-align: center;
      font-size: 0.72rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant);
      margin-bottom: 4px;
    }

    .cal-days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 2px;
    }

    .cal-day-spacer {
      height: 38px;
    }

    .cal-day {
      position: relative;
      height: 38px;
      border: 1px solid transparent;
      border-radius: 999px;
      background: transparent;
      color: var(--md-sys-color-on-surface);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .cal-day:disabled {
      color: var(--md-sys-color-outline-variant);
      cursor: default;
    }

    .cal-day.has-edition:not(.selected):hover {
      background: var(--md-sys-color-surface-container-high);
    }

    .cal-day.today:not(.selected) {
      border-color: var(--md-sys-color-primary);
      color: var(--md-sys-color-primary);
    }

    .cal-day.selected {
      background: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
    }

    .cal-day-dot {
      width: 4px;
      height: 4px;
      border-radius: 999px;
      background: var(--md-sys-color-primary);
      margin-top: 1px;
    }

    .cal-day.selected .cal-day-dot {
      background: var(--md-sys-color-on-primary);
    }

    .cal-slots {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid var(--md-sys-color-outline-variant);
    }

    .cal-slots-title {
      display: block;
      font-size: 0.74rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant);
      margin-bottom: 8px;
    }

    .cal-slots-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .cal-slot-btn {
      border: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-low);
      color: var(--md-sys-color-on-surface);
      border-radius: 8px;
      padding: 5px 12px;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .cal-slot-btn:hover {
      border-color: var(--md-sys-color-primary);
    }

    .cal-slot-btn.active {
      background: var(--md-sys-color-primary-container);
      border-color: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary-container);
    }

    .cal-footer {
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px solid var(--md-sys-color-outline-variant);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    @media (max-width: 640px) {
      .popover {
        left: 0;
        right: 0;
        width: auto;
      }
    }
  `;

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

  private getSelectedEdition(): Edition | undefined {
    if (this.editions.length === 0) return undefined;
    return (
      this.editions.find((ed) => ed.editionId === this.selectedEditionId) ??
      this.editions[0]
    );
  }

  private getTriggerLabel(): string {
    if (this.editions.length === 0) {
      return "エディションなし";
    }
    if (this.selectedEditionId === ALL_EDITIONS_ID) {
      const total = this.editions.reduce(
        (sum, ed) => sum + (ed.items ? ed.items.length : 0),
        0
      );
      return `すべて (${total})`;
    }
    const ed = this.getSelectedEdition();
    if (!ed) return "エディションなし";
    const count = ed.items ? ed.items.length : 0;
    return `${formatEditionLabel(ed.editionId)} (${count})`;
  }

  private syncMonthToSelected(): void {
    const ed = this.getSelectedEdition();
    if (!ed) return;
    const dateKey = extractEditionDate(ed);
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

  private toggleOpen(): void {
    if (!this.open) {
      this.syncMonthToSelected();
    }
    this.open = !this.open;
  }

  private prevMonth(): void {
    if (this.viewMonth === 0) {
      this.viewYear -= 1;
      this.viewMonth = 11;
    } else {
      this.viewMonth -= 1;
    }
  }

  private nextMonth(): void {
    if (this.viewMonth === 11) {
      this.viewYear += 1;
      this.viewMonth = 0;
    } else {
      this.viewMonth += 1;
    }
  }

  override render() {
    const disabled = this.editions.length === 0;
    const byDate = groupEditionsByDate(this.editions);
    const selectedEd =
      this.selectedEditionId === ALL_EDITIONS_ID
        ? undefined
        : this.getSelectedEdition();
    const selectedDateKey = selectedEd ? extractEditionDate(selectedEd) : null;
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

              ${selectedDateKey && dayEditions.length > 0
                ? html`
                    <div class="cal-slots">
                      <span class="cal-slots-title">
                        ${selectedDateKey} のエディション
                      </span>
                      <div class="cal-slots-row">
                        ${dayEditions.map((ed) => {
                          const isActive =
                            ed.editionId === selectedEd?.editionId;
                          const count = ed.items ? ed.items.length : 0;
                          return html`
                            <button
                              type="button"
                              class=${`cal-slot-btn${isActive ? " active" : ""}`}
                              @click=${() => {
                                this.emitSelect(ed.editionId);
                                this.open = false;
                              }}
                            >
                              ${extractEditionSlotLabel(ed.editionId)} (${count})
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
