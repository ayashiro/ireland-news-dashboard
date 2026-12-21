import "@material/web/progress/linear-progress.js";
import "./edition-calendar";
import "./edition-summary";
import "./news-card";

import { LitElement, css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { ALL_EDITIONS_ID, formatDateTime } from "../format";
import type { DisplayNewsItem, Edition, EditionsResponse } from "../types";
import type { EditionSelectDetail } from "./edition-calendar";

@customElement("news-dashboard")
export class NewsDashboard extends LitElement {
  @state()
  private editions: Edition[] = [];

  @state()
  private selectedEditionId: string | null = null;

  @state()
  private loading = false;

  @state()
  private fetchedAt = "";

  @state()
  private errorMessage = "";

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .container {
      max-width: 1120px;
      width: 100%;
      margin: 0 auto;
      padding: 0 20px;
      box-sizing: border-box;
    }

    .topbar {
      background: var(--md-sys-color-surface-container-lowest);
      border-bottom: 1px solid var(--md-sys-color-outline-variant);
      position: sticky;
      top: 0;
      z-index: 20;
    }

    .topbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding-top: 12px;
      padding-bottom: 12px;
      flex-wrap: wrap;
    }

    .loading-bar {
      width: 100%;
      display: block;
      --md-linear-progress-track-height: 3px;
      --md-linear-progress-active-indicator-height: 3px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-mark {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
      display: grid;
      place-items: center;
      font-size: 20px;
      flex-shrink: 0;
    }

    .brand h1 {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    .subtitle {
      margin: 0;
      font-size: 0.8rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .topbar-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .main-content {
      flex: 1;
      padding-top: 20px;
      padding-bottom: 48px;
    }

    .status-banner {
      margin-top: 18px;
      padding: 20px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-lowest);
      text-align: center;
      color: var(--md-sys-color-on-surface-variant);
    }

    .status-banner.error {
      background: var(--md-sys-color-error-container);
      border-color: var(--md-sys-color-error);
      color: var(--md-sys-color-on-error-container);
    }

    .news-grid {
      margin-top: 20px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 16px;
    }

    .footer {
      border-top: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-lowest);
      padding: 16px 0;
      font-size: 0.78rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .news-grid {
        grid-template-columns: 1fr;
      }
      .topbar-actions {
        width: 100%;
      }
      edition-calendar {
        width: 100%;
      }
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    void this.fetchEditions();
  }

  private getActiveItems(): DisplayNewsItem[] {
    if (this.editions.length === 0) return [];
    if (this.selectedEditionId === ALL_EDITIONS_ID) {
      return this.editions.flatMap((ed) =>
        (ed.items ?? []).map((item) => ({ ...item, editionId: ed.editionId }))
      );
    }
    const ed =
      this.editions.find((e) => e.editionId === this.selectedEditionId) ??
      this.editions[0];
    if (!ed) return [];
    return (ed.items ?? []).map((item) => ({
      ...item,
      editionId: ed.editionId,
    }));
  }

  private handleEditionSelect(event: CustomEvent<EditionSelectDetail>): void {
    this.selectedEditionId = event.detail.editionId;
  }

  private async fetchEditions(): Promise<void> {
    this.loading = true;
    this.errorMessage = "";

    try {
      const res = await fetch("/api/editions", { cache: "no-store" });
      // Backend /api/editions returns JSON conforming to EditionsResponse.
      const data = (await res.json()) as EditionsResponse;
      if (!res.ok) {
        throw new Error(data.error ?? `HTTP ${res.status}`);
      }

      this.editions = Array.isArray(data.editions) ? data.editions : [];
      if (
        this.selectedEditionId !== null &&
        this.selectedEditionId !== ALL_EDITIONS_ID &&
        !this.editions.some((e) => e.editionId === this.selectedEditionId)
      ) {
        this.selectedEditionId = this.editions[0]?.editionId ?? null;
      }
      this.fetchedAt = data.fetchedAt;
    } catch (err: unknown) {
      this.errorMessage = err instanceof Error ? err.message : String(err);
    } finally {
      this.loading = false;
    }
  }

  private getBannerState(): { message: string; isError: boolean } | null {
    if (this.errorMessage) {
      return { message: `読み込みエラー: ${this.errorMessage}`, isError: true };
    }
    if (this.loading && this.editions.length === 0) {
      return { message: "ニュースを読み込み中...", isError: false };
    }
    if (!this.loading && this.editions.length === 0) {
      return {
        message:
          "まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。",
        isError: false,
      };
    }
    if (this.getActiveItems().length === 0) {
      return { message: "表示できるニュースはありません。", isError: false };
    }
    return null;
  }

  override render() {
    const items = this.getActiveItems();
    const banner = this.getBannerState();
    const showEditionTag = this.selectedEditionId === ALL_EDITIONS_ID;

    return html`
      <header class="topbar">
        <div class="container topbar-inner">
          <div class="brand">
            <div class="brand-mark" aria-hidden="true">☘</div>
            <div>
              <h1>Ireland News Dashboard</h1>
              <p class="subtitle">アイルランド生活ニュース・エディション一覧</p>
            </div>
          </div>
          <div class="topbar-actions">
            <edition-calendar
              .editions=${this.editions}
              .selectedEditionId=${this.selectedEditionId}
              @edition-select=${this.handleEditionSelect}
            ></edition-calendar>
          </div>
        </div>
        ${this.loading
          ? html`<md-linear-progress
              indeterminate
              class="loading-bar"
            ></md-linear-progress>`
          : nothing}
      </header>

      <main class="container main-content">
        <edition-summary
          .editions=${this.editions}
          .selectedEditionId=${this.selectedEditionId}
        ></edition-summary>

        ${banner
          ? html`
              <section
                class=${`status-banner${banner.isError ? " error" : ""}`}
                role="status"
              >
                ${banner.message}
              </section>
            `
          : nothing}

        <section class="news-grid" aria-label="ニュース一覧">
          ${items.map(
            (item) => html`
              <news-card
                .item=${item}
                ?showEditionTag=${showEditionTag}
              ></news-card>
            `
          )}
        </section>
      </main>

      <footer class="footer">
        <div class="container footer-inner">
          <span>Ireland News Dashboard</span>
          <span>
            ${this.fetchedAt
              ? `最終取得: ${formatDateTime(this.fetchedAt, "Asia/Tokyo")} (JST)`
              : ""}
          </span>
        </div>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "news-dashboard": NewsDashboard;
  }
}
