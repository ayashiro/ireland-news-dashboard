import "@material/web/button/outlined-button.js";
import "@material/web/button/text-button.js";
import "@material/web/elevation/elevation.js";
import "@material/web/icon/icon.js";
import "@material/web/iconbutton/icon-button.js";
import "@material/web/progress/linear-progress.js";

import { MdOutlinedButton } from "@material/web/button/outlined-button.js";
import { MdTextButton } from "@material/web/button/text-button.js";
import { MdIconButton } from "@material/web/iconbutton/icon-button.js";
import { MdLinearProgress } from "@material/web/progress/linear-progress.js";

import {
  extractEditionDate,
  extractEditionSlotLabel,
  getMonthCalendarCells,
  getTodayDateKey,
  groupEditionsByDate,
  parseDateKey,
} from "./calendar";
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
  calendarOpen: boolean;
  viewYear: number;
  viewMonth: number;
}

interface DomElements {
  loadingBar: MdLinearProgress;
  editionPicker: HTMLElement;
  editionPickerBtn: MdOutlinedButton;
  editionPickerLabel: HTMLElement;
  calendarPopover: HTMLElement;
  calPrevBtn: MdIconButton;
  calNextBtn: MdIconButton;
  calMonthLabel: HTMLElement;
  calDays: HTMLElement;
  calSlots: HTMLElement;
  calAllBtn: MdTextButton;
  calCloseBtn: MdTextButton;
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

function createTextSpan(text: string, className?: string): HTMLSpanElement {
  const span = document.createElement("span");
  if (className) {
    span.className = className;
  }
  span.textContent = text;
  return span;
}

const now = new Date();
const state: AppState = {
  editions: [],
  selectedEditionId: null,
  loading: false,
  calendarOpen: false,
  viewYear: now.getFullYear(),
  viewMonth: now.getMonth(),
};

const el: DomElements = {
  loadingBar: getRequiredElement("loadingBar", MdLinearProgress),
  editionPicker: getRequiredElement("editionPicker", HTMLElement),
  editionPickerBtn: getRequiredElement("editionPickerBtn", MdOutlinedButton),
  editionPickerLabel: getRequiredElement("editionPickerLabel", HTMLElement),
  calendarPopover: getRequiredElement("calendarPopover", HTMLElement),
  calPrevBtn: getRequiredElement("calPrevBtn", MdIconButton),
  calNextBtn: getRequiredElement("calNextBtn", MdIconButton),
  calMonthLabel: getRequiredElement("calMonthLabel", HTMLElement),
  calDays: getRequiredElement("calDays", HTMLElement),
  calSlots: getRequiredElement("calSlots", HTMLElement),
  calAllBtn: getRequiredElement("calAllBtn", MdTextButton),
  calCloseBtn: getRequiredElement("calCloseBtn", MdTextButton),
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

function setCalendarOpen(open: boolean): void {
  state.calendarOpen = open;
  el.calendarPopover.classList.toggle("hidden", !open);
  el.editionPickerBtn.setAttribute("aria-expanded", String(open));
  if (open) {
    renderCalendar();
  }
}

function renderPickerTrigger(): void {
  if (state.editions.length === 0) {
    el.editionPickerLabel.textContent = "エディションなし";
    el.editionPickerBtn.disabled = true;
    return;
  }

  el.editionPickerBtn.disabled = false;
  if (state.selectedEditionId === ALL_EDITIONS_ID) {
    const total = state.editions.reduce(
      (sum, ed) => sum + (ed.items ? ed.items.length : 0),
      0
    );
    el.editionPickerLabel.textContent = `すべて (${total})`;
    return;
  }

  const ed = getSelectedEdition();
  if (!ed) return;
  const count = ed.items ? ed.items.length : 0;
  el.editionPickerLabel.textContent = `${formatEditionLabel(ed.editionId)} (${count})`;
}

function renderCalendar(): void {
  const byDate = groupEditionsByDate(state.editions);
  const selectedEd =
    state.selectedEditionId === ALL_EDITIONS_ID
      ? undefined
      : getSelectedEdition();
  const selectedDateKey = selectedEd ? extractEditionDate(selectedEd) : null;
  const todayKey = getTodayDateKey();

  el.calMonthLabel.textContent = `${state.viewYear}年 ${state.viewMonth + 1}月`;
  el.calDays.replaceChildren();

  const cells = getMonthCalendarCells(state.viewYear, state.viewMonth);
  const fragment = document.createDocumentFragment();

  for (const cell of cells) {
    if (!cell.inCurrentMonth) {
      const spacer = document.createElement("span");
      spacer.className = "cal-day-spacer";
      fragment.appendChild(spacer);
      continue;
    }

    const editionsForDay = byDate.get(cell.dateKey);
    const hasEditions = Boolean(editionsForDay && editionsForDay.length > 0);
    const isSelected = cell.dateKey === selectedDateKey;
    const isToday = cell.dateKey === todayKey;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cal-day";
    if (hasEditions) btn.classList.add("has-edition");
    if (isSelected) btn.classList.add("selected");
    if (isToday) btn.classList.add("today");
    btn.disabled = !hasEditions;
    btn.setAttribute("aria-label", `${cell.dateKey}`);

    const num = createTextSpan(String(cell.day), "cal-day-num");
    btn.appendChild(num);

    if (hasEditions) {
      const dot = document.createElement("span");
      dot.className = "cal-day-dot";
      dot.setAttribute("aria-hidden", "true");
      btn.appendChild(dot);

      btn.addEventListener("click", () => {
        const latestForDay = editionsForDay?.[editionsForDay.length - 1];
        if (!latestForDay) return;
        state.selectedEditionId = latestForDay.editionId;
        render();
        if (editionsForDay.length === 1) {
          setCalendarOpen(false);
        }
      });
    }

    fragment.appendChild(btn);
  }

  el.calDays.appendChild(fragment);
  renderCalendarSlots(byDate, selectedDateKey, selectedEd?.editionId ?? null);
}

function renderCalendarSlots(
  byDate: Map<string, Edition[]>,
  selectedDateKey: string | null,
  selectedEditionId: string | null
): void {
  el.calSlots.replaceChildren();
  if (!selectedDateKey) {
    el.calSlots.classList.add("hidden");
    return;
  }
  const dayEditions = byDate.get(selectedDateKey);
  if (!dayEditions || dayEditions.length === 0) {
    el.calSlots.classList.add("hidden");
    return;
  }

  el.calSlots.classList.remove("hidden");
  el.calSlots.appendChild(
    createTextSpan(`${selectedDateKey} のエディション`, "cal-slots-title")
  );

  const row = document.createElement("div");
  row.className = "cal-slots-row";

  for (const ed of dayEditions) {
    const slotBtn = document.createElement("button");
    slotBtn.type = "button";
    const isActive = ed.editionId === selectedEditionId;
    slotBtn.className = `cal-slot-btn${isActive ? " active" : ""}`;
    const count = ed.items ? ed.items.length : 0;
    slotBtn.textContent = `${extractEditionSlotLabel(ed.editionId)} (${count})`;
    slotBtn.addEventListener("click", () => {
      state.selectedEditionId = ed.editionId;
      render();
      setCalendarOpen(false);
    });
    row.appendChild(slotBtn);
  }

  el.calSlots.appendChild(row);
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

    const elevation = document.createElement("md-elevation");
    card.appendChild(elevation);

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
      const linkBtn = document.createElement("md-text-button");
      linkBtn.className = "article-link-btn";
      linkBtn.href = item.url;
      linkBtn.target = "_blank";
      linkBtn.trailingIcon = true;
      linkBtn.append(document.createTextNode("記事を読む"));

      const icon = document.createElement("md-icon");
      icon.slot = "icon";
      icon.textContent = "open_in_new";
      linkBtn.appendChild(icon);

      footer.appendChild(linkBtn);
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
  renderPickerTrigger();
  if (state.calendarOpen) {
    renderCalendar();
  }
  renderSummary();
  renderNews(items);
}

function syncCalendarMonthToSelected(): void {
  const ed = getSelectedEdition();
  if (!ed) return;
  const dateKey = extractEditionDate(ed);
  if (!dateKey) return;
  const parsed = parseDateKey(dateKey);
  if (!parsed) return;
  state.viewYear = parsed.year;
  state.viewMonth = parsed.month;
}

async function fetchEditions(): Promise<void> {
  state.loading = true;
  el.loadingBar.classList.remove("hidden");
  if (state.editions.length === 0) {
    setBanner("ニュースを読み込み中...");
  }

  try {
    const res = await fetch("/api/editions", { cache: "no-store" });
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

    syncCalendarMonthToSelected();
    el.fetchedAtLabel.textContent = `最終取得: ${formatDateTime(data.fetchedAt, "Asia/Tokyo")} (JST)`;
    render();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    setBanner(`読み込みエラー: ${message}`, true);
  } finally {
    state.loading = false;
    el.loadingBar.classList.add("hidden");
  }
}

el.editionPickerBtn.addEventListener("click", () => {
  if (!state.calendarOpen) {
    syncCalendarMonthToSelected();
  }
  setCalendarOpen(!state.calendarOpen);
});

el.calPrevBtn.addEventListener("click", () => {
  if (state.viewMonth === 0) {
    state.viewYear -= 1;
    state.viewMonth = 11;
  } else {
    state.viewMonth -= 1;
  }
  renderCalendar();
});

el.calNextBtn.addEventListener("click", () => {
  if (state.viewMonth === 11) {
    state.viewYear += 1;
    state.viewMonth = 0;
  } else {
    state.viewMonth += 1;
  }
  renderCalendar();
});

el.calAllBtn.addEventListener("click", () => {
  state.selectedEditionId = ALL_EDITIONS_ID;
  render();
  setCalendarOpen(false);
});

el.calCloseBtn.addEventListener("click", () => {
  setCalendarOpen(false);
});

document.addEventListener("click", (event: MouseEvent) => {
  if (!state.calendarOpen) return;
  if (
    event.target instanceof Node &&
    !el.editionPicker.contains(event.target)
  ) {
    setCalendarOpen(false);
  }
});

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape" && state.calendarOpen) {
    setCalendarOpen(false);
  }
});

void fetchEditions();
