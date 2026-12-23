import { LitElement, html, nothing, svg, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  CATEGORY_LABELS,
  isSafeHttpUrl,
  normalizeCategory,
  resolveDeadline,
} from "../format";
import type { DisplayNewsItem } from "../types";
import styles from "./news-card.css?inline";

const EXTERNAL_ICON_SVG = svg`
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
  >
    <path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7.5 8.5" />
  </svg>
`;

@customElement("news-card")
export class NewsCard extends LitElement {
  @property({ attribute: false })
  item?: DisplayNewsItem;

  @property({ attribute: false })
  now: Date = new Date();

  static override styles = unsafeCSS(styles);

  override render() {
    const item = this.item;
    if (!item) {
      return nothing;
    }

    const catKey = normalizeCategory(item.category);
    const isWarn = catKey === "weather_warning";
    const deadline = resolveDeadline(
      item.validUntil,
      item.validityBasis,
      this.now
    );
    const hasVerifiedLink =
      Boolean(item.url) && item.urlVerified === true && isSafeHttpUrl(item.url);
    const sourceName = item.source?.trim() || "";
    const linkLabel = sourceName
      ? `${sourceName}の記事を読む`
      : "記事を読む";

    return html`
      <article class=${`item${isWarn ? " warning" : ""}`}>
        ${deadline
          ? html`
              <div class="until">
                <strong>${deadline.when}</strong>
                <span>${deadline.sub}</span>
              </div>
            `
          : nothing}

        <div class="story">
          <div class="cat">
            <span class=${`mini ${catKey}`} aria-hidden="true"></span>
            <span>${CATEGORY_LABELS[catKey]}</span>
          </div>
          <h3>${item.headline || "(無題)"}</h3>
          ${item.lead ? html`<p class="lead">${item.lead}</p>` : nothing}
        </div>

        <div class="more">
          ${item.detail ? html`<p class="detail">${item.detail}</p>` : nothing}
          ${hasVerifiedLink
            ? html`
                <a
                  class="source"
                  href=${item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${linkLabel}</span>
                  ${EXTERNAL_ICON_SVG}
                </a>
              `
            : html`
                <p class="source no-link">
                  ${sourceName ? html`<span>${sourceName}</span>` : nothing}
                  <span class="no-link-label">リンクなし</span>
                </p>
              `}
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
