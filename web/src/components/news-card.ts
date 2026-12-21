import "@material/web/button/text-button.js";
import "@material/web/elevation/elevation.js";
import "@material/web/icon/icon.js";

import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  formatEditionLabel,
  normalizeCategory,
  normalizePriority,
} from "../format";
import type { DisplayNewsItem } from "../types";

@customElement("news-card")
export class NewsCard extends LitElement {
  @property({ attribute: false })
  item?: DisplayNewsItem;

  @property({ type: Boolean })
  showEditionTag = false;

  static override styles = css`
    :host {
      display: flex;
    }

    .card {
      position: relative;
      flex: 1;
      background: var(--md-sys-color-surface-container-lowest);
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: var(--radius-lg);
      padding: 18px 20px 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      --md-elevation-level: 1;
      transition: --md-elevation-level 0.2s ease, transform 0.15s ease;
    }

    .card:hover {
      --md-elevation-level: 3;
      transform: translateY(-1px);
    }

    .card.weather-warning {
      border-color: var(--warn-border);
      background: linear-gradient(
        180deg,
        var(--warn-bg) 0%,
        var(--md-sys-color-surface-container-lowest) 45%
      );
    }

    .card-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }

    .badges {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.74rem;
      font-weight: 500;
      padding: 3px 10px;
      border-radius: 8px;
    }

    .badge-p1 {
      background: var(--md-sys-color-error-container);
      color: var(--md-sys-color-on-error-container);
    }

    .badge-p2 {
      background: #ffedd5;
      color: #9a3412;
    }

    .badge-p3 {
      background: var(--md-sys-color-primary-container);
      color: var(--md-sys-color-on-primary-container);
    }

    .badge-p4 {
      background: var(--md-sys-color-surface-container-high);
      color: var(--md-sys-color-on-surface-variant);
    }

    .badge-cat {
      background: #eef2ff;
      color: #3730a3;
    }

    .badge-cat.cat-weather_warning {
      background: #fef3c7;
      color: var(--warn-text);
    }

    .badge-cat.cat-transport {
      background: #e0f2fe;
      color: #0369a1;
    }

    .badge-cat.cat-living {
      background: var(--md-sys-color-secondary-container);
      color: var(--md-sys-color-on-secondary-container);
    }

    .badge-cat.cat-visa {
      background: #f3e8ff;
      color: #6b21a8;
    }

    .badge-cat.cat-event {
      background: #fce7f3;
      color: #9d174d;
    }

    .edition-tag {
      font-size: 0.74rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .card-headline {
      margin: 0;
      font-size: 1.06rem;
      font-weight: 600;
      line-height: 1.45;
      color: var(--md-sys-color-on-surface);
    }

    .card-lead {
      margin: 0;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface);
    }

    .card-detail {
      margin: 0;
      font-size: 0.85rem;
      color: var(--md-sys-color-on-surface-variant);
      flex: 1;
    }

    .card-footer {
      margin-top: 6px;
      padding-top: 8px;
      border-top: 1px solid var(--md-sys-color-outline-variant);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.8rem;
    }

    .source-name {
      color: var(--md-sys-color-on-surface-variant);
      font-weight: 500;
    }

    .article-link-btn {
      --md-text-button-container-height: 32px;
    }

    .no-link {
      color: var(--md-sys-color-outline);
      font-size: 0.76rem;
    }
  `;

  override render() {
    const item = this.item;
    if (!item) {
      return nothing;
    }

    const catKey = normalizeCategory(item.category);
    const isWarn = catKey === "weather_warning";
    const prio = normalizePriority(item.priority);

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
