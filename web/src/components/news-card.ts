import { LitElement, html, nothing, svg, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  CATEGORY_LABELS,
  formatKeyDate,
  isSafeHttpUrl,
  normalizeCategory,
} from "../format";
import type { DisplayNewsItem } from "../types";
import styles from "./news-card.css?inline";

const ARROW_SVG = svg`
  <svg
    class="arrow"
    aria-hidden="true"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
`;

@customElement("news-card")
export class NewsCard extends LitElement {
  @property({ attribute: false })
  item?: DisplayNewsItem;

  @property({ attribute: false })
  now: Date = new Date();

  /** When true, renders expanded inside the yellow "先に確認したいこと" box without category. */
  @property({ type: Boolean })
  featured = false;

  static override styles = unsafeCSS(styles);

  private renderSourceLink(item: DisplayNewsItem) {
    const hasVerifiedLink =
      Boolean(item.url) && item.urlVerified === true && isSafeHttpUrl(item.url);
    const sourceName = item.source?.trim() || "";
    const linkLabel = sourceName
      ? `${sourceName}の記事を読む`
      : "記事を読む";

    if (hasVerifiedLink) {
      return html`
        <a
          class="source"
          href=${item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          ${linkLabel}
        </a>
      `;
    }

    return html`
      <span class="source no-link">
        ${sourceName ? html`<span>${sourceName}</span>` : nothing}
        <span>リンクなし</span>
      </span>
    `;
  }

  private renderKeyDate(item: DisplayNewsItem) {
    const keyDate = formatKeyDate(item.keyDate, this.now);
    if (!keyDate) return nothing;
    return html`
      <span class="key-date">
        <span class="key-date-label">${keyDate.label}</span>
        ${keyDate.text}${keyDate.ended ? "（終了）" : nothing}
      </span>
    `;
  }

  override render() {
    const item = this.item;
    if (!item) {
      return nothing;
    }

    const headline = item.headline || "(無題)";
    const keyDate = this.renderKeyDate(item);

    if (this.featured) {
      const lead = item.lead ?? "";
      const detail = item.detail ?? "";
      const hasCopy = Boolean(lead || detail);

      return html`
        <article class="featured">
          <h3>${headline}</h3>
          ${hasCopy ? html`<p>${lead}${detail}</p>` : nothing}
          <div class="meta">
            ${keyDate}
            ${this.renderSourceLink(item)}
          </div>
        </article>
      `;
    }

    const catKey = normalizeCategory(item.category);

    return html`
      <details class="row">
        <summary>
          <div class="text">
            <h3>${headline}</h3>
            ${item.lead ? html`<p class="lead">${item.lead}</p>` : nothing}
            <div class="meta">
              <span>${CATEGORY_LABELS[catKey]}</span>
              ${keyDate}
            </div>
          </div>
          ${ARROW_SVG}
        </summary>
        <div class="body">
          ${item.detail ? html`<p class="detail">${item.detail}</p>` : nothing}
          ${this.renderSourceLink(item)}
        </div>
      </details>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "news-card": NewsCard;
  }
}
