import { LitElement, html, nothing, svg, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import {
  normalizeCategory,
  normalizePriority,
  resolveDeadline,
} from "../format";
import type { DisplayNewsItem, NewsCategory } from "../types";
import styles from "./news-terrace.css?inline";

export interface DoorSelectDetail {
  key: string;
}

const FANLIGHT_SVG = svg`
  <svg
    aria-hidden="true"
    width="104"
    height="54"
    viewBox="0 0 104 54"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
  >
    <path
      d="M2 52a50 50 0 0 1 100 0ZM34 52a18 18 0 0 1 36 0M52 34V2M39.3 39.3 16.6 16.6M64.7 39.3 87.4 16.6"
    />
  </svg>
`;

@customElement("news-terrace")
export class NewsTerrace extends LitElement {
  @property({ attribute: false })
  items: readonly DisplayNewsItem[] = [];

  @property({ type: String })
  selectedCategory: "all" | NewsCategory = "all";

  @property({ attribute: false })
  now: Date = new Date();

  static override styles = unsafeCSS(styles);

  private emitDoorSelect(key: string): void {
    this.dispatchEvent(
      new CustomEvent<DoorSelectDetail>("door-select", {
        detail: { key },
        bubbles: true,
        composed: true,
      })
    );
  }

  override render() {
    if (this.items.length === 0) {
      return nothing;
    }

    const entries = this.items.map((item) => {
      const cat = normalizeCategory(item.category);
      const prio = normalizePriority(item.priority);
      const deadline = resolveDeadline(
        item.validUntil,
        item.validityBasis,
        this.now
      );
      const key = `${item.editionId}/${item.id}`;
      const headline = item.headline || "(無題)";
      const matched =
        this.selectedCategory === "all" || cat === this.selectedCategory;
      return { item, cat, prio, deadline, key, headline, matched };
    });

    return html`
      <div class="street">
        <nav class="terrace" aria-label="期限の近い順のニュース">
          ${repeat(
            entries,
            (entry) => entry.key,
            (entry) => {
              const ariaLabel = entry.deadline
                ? `${entry.headline}、${entry.deadline.ariaLabel}`
                : entry.headline;
              return html`
                <button
                  type="button"
                  class=${`door p${entry.prio} ${entry.cat}${entry.matched ? "" : " dim"}`}
                  aria-label=${ariaLabel}
                  aria-hidden=${entry.matched ? nothing : "true"}
                  tabindex=${entry.matched ? nothing : "-1"}
                  ?disabled=${!entry.matched}
                  @click=${() => {
                    if (entry.matched) {
                      this.emitDoorSelect(entry.key);
                    }
                  }}
                >
                  ${FANLIGHT_SVG}
                  <span class="month">${entry.deadline?.doorMonth ?? ""}</span>
                  <span class="day">${entry.deadline?.doorDay ?? "—"}</span>
                  <span class="knob" aria-hidden="true"></span>
                </button>
              `;
            }
          )}
        </nav>
        <div class="pavement">
          <div class="names" aria-hidden="true">
            ${repeat(
              entries,
              (entry) => entry.key,
              (entry) => html`
                <div class=${entry.matched ? "" : "dim"}>${entry.headline}</div>
              `
            )}
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "news-terrace": NewsTerrace;
  }
}
