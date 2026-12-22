import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { formatDateTime, formatEditionLabel } from "../format";
import type { Edition } from "../types";
import styles from "./edition-summary.css?inline";

@customElement("edition-summary")
export class EditionSummary extends LitElement {
  /** Edition shown in single-edition view, or undefined while loading. */
  @property({ attribute: false })
  edition?: Edition;

  /** Loaded editions in "show all" view, or null outside that view. */
  @property({ attribute: false })
  feed: readonly Edition[] | null = null;

  /** Number of currently valid items in the default view, or null outside that view. */
  @property({ attribute: false })
  activeCount: number | null = null;

  static override styles = unsafeCSS(styles);

  override render() {
    if (this.activeCount !== null) {
      return html`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">現在有効なニュース</span>
            <span>${this.activeCount} 件の有効な記事</span>
          </div>
        </section>
      `;
    }

    if (this.feed) {
      if (this.feed.length === 0) return nothing;
      const total = this.feed.reduce(
        (sum, ed) => sum + (ed.items ? ed.items.length : 0),
        0
      );
      return html`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">
              全エディション表示（${this.feed.length} 回分を読み込み済み）
            </span>
            <span>${total} 件の記事</span>
          </div>
        </section>
      `;
    }

    const ed = this.edition;
    if (!ed) {
      return nothing;
    }

    const dublinWin = `${formatDateTime(ed.windowStart, "Europe/Dublin")} 〜 ${formatDateTime(ed.windowEnd, "Europe/Dublin")} (Dublin)`;
    const jstCreated = `${formatDateTime(ed.createdAt, "Asia/Tokyo")} (JST)`;

    return html`
      <section class="summary" aria-live="polite">
        <div class="summary-main">
          <span class="summary-title">${formatEditionLabel(ed.editionId)}</span>
          <span>対象期間: ${dublinWin}</span>
          <span>収集: ${jstCreated}</span>
        </div>
        <div class="summary-stats">
          <span>Status: ${ed.status || "-"}</span>
          <span>
            Tokens: ${ed.inputTokens || 0} in / ${ed.outputTokens || 0} out
          </span>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "edition-summary": EditionSummary;
  }
}
