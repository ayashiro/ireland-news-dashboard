import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { Edition } from "../types";
import styles from "./edition-summary.css?inline";

@customElement("edition-summary")
export class EditionSummary extends LitElement {
  /** Edition shown in single-edition view, or undefined outside that view. */
  @property({ attribute: false })
  edition?: Edition;

  static override styles = unsafeCSS(styles);

  override render() {
    const ed = this.edition;
    if (!ed) {
      return nothing;
    }

    const input = (ed.inputTokens || 0).toLocaleString("ja-JP");
    const output = (ed.outputTokens || 0).toLocaleString("ja-JP");

    return html`
      <p class="tokens" aria-live="polite">
        トークン数: 入力 ${input} / 出力 ${output}
      </p>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "edition-summary": EditionSummary;
  }
}
