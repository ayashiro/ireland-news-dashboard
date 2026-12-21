import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ALL_EDITIONS_ID, formatDateTime, formatEditionLabel } from "../format";
import type { Edition } from "../types";

@customElement("edition-summary")
export class EditionSummary extends LitElement {
  @property({ attribute: false })
  editions: readonly Edition[] = [];

  @property({ type: String })
  selectedEditionId: string | null = null;

  static override styles = css`
    :host {
      display: block;
    }

    .summary {
      background: var(--md-sys-color-surface-container-low);
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: var(--radius-lg);
      padding: 14px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 0.85rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .summary-main {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }

    .summary-title {
      font-weight: 600;
      color: var(--md-sys-color-on-surface);
      font-size: 0.95rem;
    }

    .summary-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
    }
  `;

  override render() {
    if (this.editions.length === 0) {
      return nothing;
    }

    if (this.selectedEditionId === ALL_EDITIONS_ID) {
      const total = this.editions.reduce(
        (sum, ed) => sum + (ed.items ? ed.items.length : 0),
        0
      );
      return html`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">
              全エディション表示（直近 ${this.editions.length} 回）
            </span>
            <span>合計 ${total} 件の記事</span>
          </div>
        </section>
      `;
    }

    const ed =
      this.editions.find((e) => e.editionId === this.selectedEditionId) ??
      this.editions[0];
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
