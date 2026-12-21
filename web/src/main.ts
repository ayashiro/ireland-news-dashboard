import "./styles.css";
import type {
  DisplayNewsItem,
  Edition,
  EditionsResponse,
  NewsCategory,
  PriorityLevel,
} from "./types";

const ALL_EDITIONS_ID = "__all__";

const CATEGORY_LABELS: Record<NewsCategory, string> = {
  weather_warning: "気象警報",
  transport: "交通",
  living: "暮らし",
  visa: "ビザ・手続き",
  event: "イベント",
  other: "その他",
};

const PRIORITY_LABELS: Record<PriorityLevel, string> = {
  1: "P1 最重要",
  2: "P2 重要",
  3: "P3 注目",
  4: "P4 話題",
};

interface AppState {
  editions: Edition[];
  selectedEditionId: string | null;
  loading: boolean;
}

interface DomElements {
  refreshBtn: HTMLButtonElement;
  editionSelect: HTMLSelectElement;
  editionSummary: HTMLElement;
  statusBanner: HTMLElement;
  newsGrid: HTMLElement;
  fetchedAtLabel: HTMLElement;
}

function getRequiredElement<T extends HTMLElement>(
  id: string,
  ctor: new () => T
): T {
  const element = document.getElementById(id);
  if (!(element instanceof ctor)) {
    throw new Error(`Required element #${id} not found`);
  }
  return element;
}

function normalizeCategory(raw: string): NewsCategory {
  switch (raw) {
    case "weather_warning":
    case "transport":
    case "living":
    case "visa":
    case "event":
    case "other":
      return raw;
    default:
      return "other";
  }
}

function normalizePriority(raw: number): PriorityLevel {
  if (raw === 1 || raw === 2 || raw === 3 || raw === 4) {
    return raw;
  }
  return 4;
}

function formatEditionLabel(id: string): string {
  if (!id) return "";
  if (id.endsWith("-am")) return `${id.slice(0, -3)} 朝`;
  if (id.endsWith("-noon")) return `${id.slice(0, -5)} 昼`;
  if (id.endsWith("-pm")) return `${id.slice(0, -3)} 夜`;
  return id;
}

function formatDateTime(iso: string, timeZone: string): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone,
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

const state: AppState = {
  editions: [],
  selectedEditionId: null,
  loading: false,
};

const el: DomElements = {
  refreshBtn: getRequiredElement("refreshBtn", HTMLButtonElement),
  editionSelect: getRequiredElement("editionSelect", HTMLSelectElement),
  editionSummary: getRequiredElement("editionSummary", HTMLElement),
  statusBanner: getRequiredElement("statusBanner", HTMLElement),
  newsGrid: getRequiredElement("newsGrid", HTMLElement),
  fetchedAtLabel: getRequiredElement("fetchedAtLabel", HTMLElement),
};

function setBanner(message: string, isError = false): void {
  if (!message) {
    el.statusBanner.classList.add("hidden");
    el.statusBanner.textContent = "";
    el.statusBanner.classList.remove("error");
    return;
  }
  el.statusBanner.textContent = message;
  el.statusBanner.classList.toggle("error", isError);
  el.statusBanner.classList.remove("hidden");
}

function getSelectedEdition(): Edition | undefined {
  if (state.editions.length === 0) return undefined;
  return (
    state.editions.find((ed) => ed.editionId === state.selectedEditionId) ??
    state.editions[0]
  );
}

function getActiveItems(): DisplayNewsItem[] {
  if (state.editions.length === 0) return [];
  if (state.selectedEditionId === ALL_EDITIONS_ID) {
    return state.editions.flatMap((ed) =>
      (ed.items ?? []).map((item) => ({ ...item, editionId: ed.editionId }))
    );
  }
  const ed = getSelectedEdition();
  if (!ed) return [];
  return (ed.items ?? []).map((item) => ({ ...item, editionId: ed.editionId }));
}

function renderEditionSelect(): void {
  el.editionSelect.replaceChildren();
  const firstEdition = state.editions[0];
  if (!firstEdition) {
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "エディションなし";
    el.editionSelect.appendChild(emptyOption);
    el.editionSelect.disabled = true;
    return;
  }

  el.editionSelect.disabled = false;
  const currentId = state.selectedEditionId ?? firstEdition.editionId;
  const totalItems = state.editions.reduce(
    (sum, ed) => sum + (ed.items ? ed.items.length : 0),
    0
  );

  const allOption = document.createElement("option");
  allOption.value = ALL_EDITIONS_ID;
  allOption.textContent = `すべて (${totalItems})`;
  el.editionSelect.appendChild(allOption);

  for (const ed of state.editions) {
    const count = ed.items ? ed.items.length : 0;
    const option = document.createElement("option");
    option.value = ed.editionId;
    option.textContent = `${formatEditionLabel(ed.editionId)} (${count})`;
    el.editionSelect.appendChild(option);
  }

  el.editionSelect.value = currentId;
}

function createTextSpan(text: string, className?: string): HTMLSpanElement {
  const span = document.createElement("span");
  if (className) {
    span.className = className;
  }
  span.textContent = text;
  return span;
}

function renderSummary(): void {
  if (state.editions.length === 0) {
    el.editionSummary.classList.add("hidden");
    el.editionSummary.replaceChildren();
    return;
  }

  el.editionSummary.classList.remove("hidden");
  el.editionSummary.replaceChildren();

  if (state.selectedEditionId === ALL_EDITIONS_ID) {
    const total = state.editions.reduce(
      (sum, ed) => sum + (ed.items ? ed.items.length : 0),
      0
    );
    const mainDiv = document.createElement("div");
    mainDiv.className = "summary-main";
    mainDiv.append(
      createTextSpan(
        `全エディション表示（直近 ${state.editions.length} 回）`,
        "summary-title"
      ),
      createTextSpan(`合計 ${total} 件の記事`)
    );
    el.editionSummary.append(mainDiv);
    return;
  }

  const ed = getSelectedEdition();
  if (!ed) return;

  const dublinWin = `${formatDateTime(ed.windowStart, "Europe/Dublin")} 〜 ${formatDateTime(ed.windowEnd, "Europe/Dublin")} (Dublin)`;
  const jstCreated = `${formatDateTime(ed.createdAt, "Asia/Tokyo")} (JST)`;

  const mainDiv = document.createElement("div");
  mainDiv.className = "summary-main";
  mainDiv.append(
    createTextSpan(formatEditionLabel(ed.editionId), "summary-title"),
    createTextSpan(`対象期間: ${dublinWin}`),
    createTextSpan(`収集: ${jstCreated}`)
  );

  const statsDiv = document.createElement("div");
  statsDiv.className = "summary-stats";
  statsDiv.append(
    createTextSpan(`Status: ${ed.status || "-"}`),
    createTextSpan(
      `Tokens: ${ed.inputTokens || 0} in / ${ed.outputTokens || 0} out`
    )
  );

  el.editionSummary.append(mainDiv, statsDiv);
}

function renderNews(items: readonly DisplayNewsItem[]): void {
  el.newsGrid.replaceChildren();
  if (state.editions.length === 0) {
    setBanner(
      "まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。"
    );
    return;
  }

  if (items.length === 0) {
    setBanner("表示できるニュースはありません。");
    return;
  }
  setBanner("");

  const showEditionTag = state.selectedEditionId === ALL_EDITIONS_ID;
  const fragment = document.createDocumentFragment();

  for (const item of items) {
    const card = document.createElement("article");
    const catKey = normalizeCategory(item.category);
    const isWarn = catKey === "weather_warning";
    card.className = `news-card${isWarn ? " weather-warning" : ""}`;

    const prio = normalizePriority(item.priority);

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const badges = document.createElement("div");
    badges.className = "badges";
    badges.append(
      createTextSpan(PRIORITY_LABELS[prio], `badge badge-p${prio}`),
      createTextSpan(CATEGORY_LABELS[catKey], `badge badge-cat cat-${catKey}`)
    );
    meta.appendChild(badges);

    if (showEditionTag && item.editionId) {
      meta.appendChild(
        createTextSpan(formatEditionLabel(item.editionId), "edition-tag")
      );
    }

    const headline = document.createElement("h2");
    headline.className = "card-headline";
    headline.textContent = item.headline || "(無題)";

    const lead = document.createElement("p");
    lead.className = "card-lead";
    lead.textContent = item.lead || "";

    const detail = document.createElement("p");
    detail.className = "card-detail";
    detail.textContent = item.detail || "";

    const footer = document.createElement("div");
    footer.className = "card-footer";
    footer.appendChild(
      createTextSpan(item.source || "Unknown source", "source-name")
    );

    if (item.url && item.urlVerified) {
      const link = document.createElement("a");
      link.className = "article-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "記事を読む ↗";
      footer.appendChild(link);
    } else {
      footer.appendChild(createTextSpan("リンクなし", "no-link"));
    }

    card.append(meta, headline, lead, detail, footer);
    fragment.appendChild(card);
  }

  el.newsGrid.appendChild(fragment);
}

function render(): void {
  const items = getActiveItems();
  renderEditionSelect();
  renderSummary();
  renderNews(items);
}

async function fetchEditions(forceRefresh = false): Promise<void> {
  state.loading = true;
  el.refreshBtn.disabled = true;
  if (state.editions.length === 0) {
    setBanner("ニュースを読み込み中...");
  }

  try {
    const query = forceRefresh ? "?refresh=1" : "";
    const res = await fetch(`/api/editions${query}`, { cache: "no-store" });
    // Backend /api/editions returns JSON conforming to EditionsResponse.
    const data = (await res.json()) as EditionsResponse;
    if (!res.ok) {
      throw new Error(data.error ?? `HTTP ${res.status}`);
    }

    state.editions = Array.isArray(data.editions) ? data.editions : [];
    if (
      state.selectedEditionId !== null &&
      state.selectedEditionId !== ALL_EDITIONS_ID &&
      !state.editions.some((e) => e.editionId === state.selectedEditionId)
    ) {
      state.selectedEditionId = state.editions[0]?.editionId ?? null;
    }

    el.fetchedAtLabel.textContent = `最終取得: ${formatDateTime(data.fetchedAt, "Asia/Tokyo")} (JST)`;
    render();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    setBanner(`読み込みエラー: ${message}`, true);
  } finally {
    state.loading = false;
    el.refreshBtn.disabled = false;
  }
}

el.refreshBtn.addEventListener("click", () => {
  void fetchEditions(true);
});

el.editionSelect.addEventListener("change", () => {
  state.selectedEditionId = el.editionSelect.value || null;
  render();
});

void fetchEditions(false);
