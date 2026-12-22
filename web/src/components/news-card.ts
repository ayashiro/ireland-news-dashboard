import "@material/web/button/text-button.js";
import "@material/web/elevation/elevation.js";
import "@material/web/icon/icon.js";

import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  formatEditionLabel,
  formatValidUntil,
  normalizeCategory,
  normalizePriority,
} from "../format";
import type { DisplayNewsItem } from "../types";
import styles from "./news-card.css?inline";

@customElement("news-card")
export class NewsCard extends LitElement {
  @property({ attribute: false })
  item?: DisplayNewsItem;

  @property({ type: Boolean })
  showEditionTag = false;

  static override styles = unsafeCSS(styles);

  override render() {
    const item = this.item;
    if (!item) {
      return nothing;
    }

    const catKey = normalizeCategory(item.category);
    const isWarn = catKey === "weather_warning";
    const prio = normalizePriority(item.priority);
    const validLabel = formatValidUntil(item.validUntil, item.validityBasis);

    return html`
      <article class=${`card${isWarn ? " weather-warning" : ""}`}>
        <md-elevation></md-elevation>

        <div class="card-meta">
          <div class="badges">
            <span class=${`badge badge-p${prio}`}>
              ${PRIORITY_LABELS[prio]}
            </span>
            <span class=${`badge badge-cat cat-${catKey}`}>
              ${CATEGORY_LABELS[catKey]}
            </span>
          </div>
          ${this.showEditionTag && item.editionId
            ? html`<span class="edition-tag">
                ${formatEditionLabel(item.editionId)}
              </span>`
            : nothing}
        </div>

        <h2 class="card-headline">${item.headline || "(無題)"}</h2>
        <p class="card-lead">${item.lead || ""}</p>
        <p class="card-detail">${item.detail || ""}</p>

        ${validLabel
          ? html`<p class="valid-until">${validLabel}</p>`
          : nothing}

        <div class="card-footer">
          <span class="source-name">${item.source || "Unknown source"}</span>
          ${item.url && item.urlVerified
            ? html`
                <md-text-button
                  class="article-link-btn"
                  href=${item.url}
                  target="_blank"
                  trailing-icon
                >
                  記事を読む
                  <md-icon slot="icon">open_in_new</md-icon>
                </md-text-button>
              `
            : html`<span class="no-link">リンクなし</span>`}
        </div>
      </article>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "news-card": NewsCard;
  }
}
