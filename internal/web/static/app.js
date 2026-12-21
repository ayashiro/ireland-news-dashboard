const CATEGORY_LABELS = {
  all: "すべて",
  weather_warning: "気象警報",
  transport: "交通",
  living: "暮らし",
  visa: "ビザ・手続き",
  event: "イベント",
  other: "その他",
};

const PRIORITY_LABELS = {
  1: "P1 最重要",
  2: "P2 重要",
  3: "P3 注目",
  4: "P4 話題",
};

const state = {
  editions: [],
  selectedEditionId: null, // null = latest, "__all__" = all editions
  selectedCategory: "all",
  keyword: "",
  loading: false,
};

const el = {
  dbBadge: document.getElementById("dbBadge"),
  refreshBtn: document.getElementById("refreshBtn"),
  editionTabs: document.getElementById("editionTabs"),
  categoryFilters: document.getElementById("categoryFilters"),
  searchInput: document.getElementById("searchInput"),
  editionSummary: document.getElementById("editionSummary"),
  statusBanner: document.getElementById("statusBanner"),
  newsGrid: document.getElementById("newsGrid"),
  fetchedAtLabel: document.getElementById("fetchedAtLabel"),
};

function formatEditionLabel(id) {
  if (!id) return "";
  if (id.endsWith("-am")) return `${id.slice(0, -3)} 朝`;
  if (id.endsWith("-noon")) return `${id.slice(0, -5)} 昼`;
  if (id.endsWith("-pm")) return `${id.slice(0, -3)} 夜`;
  return id;
}

function formatDateTime(iso, timeZone) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone,
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}

function setBanner(message, isError = false) {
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

function getActiveItems() {
  if (state.editions.length === 0) return [];
  if (state.selectedEditionId === "__all__") {
    return state.editions.flatMap((ed) =>
      (ed.items || []).map((item) => ({ ...item, _editionId: ed.editionId }))
    );
  }
  const ed =
    state.editions.find((e) => e.editionId === state.selectedEditionId) ||
    state.editions[0];
  return (ed.items || []).map((item) => ({ ...item, _editionId: ed.editionId }));
}

function renderEditionTabs() {
  el.editionTabs.innerHTML = "";
  if (state.editions.length === 0) return;

  const currentId = state.selectedEditionId || state.editions[0].editionId;

  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = `pill${currentId === "__all__" ? " active" : ""}`;
  const totalItems = state.editions.reduce(
    (sum, ed) => sum + (ed.items ? ed.items.length : 0),
    0
  );
  allBtn.innerHTML = `すべて<span class="count">(${totalItems})</span>`;
  allBtn.addEventListener("click", () => {
    state.selectedEditionId = "__all__";
    render();
  });
  el.editionTabs.appendChild(allBtn);

  state.editions.forEach((ed) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill${currentId === ed.editionId ? " active" : ""}`;
    const count = ed.items ? ed.items.length : 0;
    btn.innerHTML = `${formatEditionLabel(ed.editionId)}<span class="count">(${count})</span>`;
    btn.addEventListener("click", () => {
      state.selectedEditionId = ed.editionId;
      render();
    });
    el.editionTabs.appendChild(btn);
  });
}

function renderCategoryFilters(items) {
  el.categoryFilters.innerHTML = "";
  const counts = { all: items.length };
  items.forEach((it) => {
    const c = it.category || "other";
    counts[c] = (counts[c] || 0) + 1;
  });

  Object.entries(CATEGORY_LABELS).forEach(([key, label]) => {
    const count = counts[key] || 0;
    if (key !== "all" && count === 0 && state.selectedCategory !== key) {
      return;
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill${state.selectedCategory === key ? " active" : ""}`;
    btn.innerHTML = `${label}<span class="count">(${count})</span>`;
    btn.addEventListener("click", () => {
      state.selectedCategory = key;
      render();
    });
    el.categoryFilters.appendChild(btn);
  });
}

function renderSummary() {
  if (state.editions.length === 0) {
    el.editionSummary.classList.add("hidden");
    return;
  }

  el.editionSummary.classList.remove("hidden");
  if (state.selectedEditionId === "__all__") {
    const total = state.editions.reduce(
      (sum, ed) => sum + (ed.items ? ed.items.length : 0),
      0
    );
    el.editionSummary.innerHTML = `
      <div class="summary-main">
        <span class="summary-title">全エディション表示（直近 ${state.editions.length} 回）</span>
        <span>合計 ${total} 件の記事</span>
      </div>
    `;
    return;
  }

  const ed =
    state.editions.find((e) => e.editionId === state.selectedEditionId) ||
    state.editions[0];
  const dublinWin = `${formatDateTime(ed.windowStart, "Europe/Dublin")} 〜 ${formatDateTime(ed.windowEnd, "Europe/Dublin")} (Dublin)`;
  const jstCreated = `${formatDateTime(ed.createdAt, "Asia/Tokyo")} (JST)`;

  el.editionSummary.innerHTML = `
    <div class="summary-main">
      <span class="summary-title">${formatEditionLabel(ed.editionId)}</span>
      <span>対象期間: ${dublinWin}</span>
      <span>収集: ${jstCreated}</span>
    </div>
    <div class="summary-stats">
      <span>Model: ${ed.model || "-"}</span>
      <span>Status: ${ed.status || "-"}</span>
      <span>Tokens: ${ed.inputTokens || 0} in / ${ed.outputTokens || 0} out</span>
    </div>
  `;
}

function renderNews(items) {
  el.newsGrid.innerHTML = "";
  if (state.editions.length === 0) {
    setBanner("まだ Firestore にニュースエディションが保存されていません。Cloud Run ジョブの実行後に表示されます。");
    return;
  }

  const kw = state.keyword.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (state.selectedCategory !== "all" && item.category !== state.selectedCategory) {
      return false;
    }
    if (!kw) return true;
    const haystack = `${item.headline} ${item.lead} ${item.detail} ${item.source}`.toLowerCase();
    return haystack.includes(kw);
  });

  if (filtered.length === 0) {
    setBanner("条件に一致するニュースはありません。");
    return;
  }
  setBanner("");

  const showEditionTag = state.selectedEditionId === "__all__";
  const fragment = document.createDocumentFragment();

  filtered.forEach((item) => {
    const card = document.createElement("article");
    const isWarn = item.category === "weather_warning";
    card.className = `news-card${isWarn ? " weather-warning" : ""}`;

    const prio = item.priority >= 1 && item.priority <= 4 ? item.priority : 4;
    const catKey = CATEGORY_LABELS[item.category] ? item.category : "other";
    const catLabel = CATEGORY_LABELS[catKey];

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const badges = document.createElement("div");
    badges.className = "badges";

    const pBadge = document.createElement("span");
    pBadge.className = `badge badge-p${prio}`;
    pBadge.textContent = PRIORITY_LABELS[prio];
    badges.appendChild(pBadge);

    const cBadge = document.createElement("span");
    cBadge.className = `badge badge-cat cat-${catKey}`;
    cBadge.textContent = catLabel;
    badges.appendChild(cBadge);

    meta.appendChild(badges);

    if (showEditionTag && item._editionId) {
      const edTag = document.createElement("span");
      edTag.className = "edition-tag";
      edTag.textContent = formatEditionLabel(item._editionId);
      meta.appendChild(edTag);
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

    const source = document.createElement("span");
    source.className = "source-name";
    source.textContent = item.source || "Unknown source";
    footer.appendChild(source);

    if (item.url && item.urlVerified) {
      const a = document.createElement("a");
      a.className = "article-link";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "記事を読む ↗";
      footer.appendChild(a);
    } else {
      const noLink = document.createElement("span");
      noLink.className = "no-link";
      noLink.textContent = "リンクなし";
      footer.appendChild(noLink);
    }

    card.append(meta, headline, lead, detail, footer);
    fragment.appendChild(card);
  });

  el.newsGrid.appendChild(fragment);
}

function render() {
  const items = getActiveItems();
  renderEditionTabs();
  renderCategoryFilters(items);
  renderSummary();
  renderNews(items);
}

async function fetchEditions(forceRefresh = false) {
  state.loading = true;
  el.refreshBtn.disabled = true;
  if (state.editions.length === 0) {
    setBanner("Firestore からニュースを読み込み中...");
  }

  try {
    const query = forceRefresh ? "?refresh=1" : "";
    const res = await fetch(`/api/editions${query}`, { cache: "no-store" });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }

    state.editions = Array.isArray(data.editions) ? data.editions : [];
    if (
      state.selectedEditionId &&
      state.selectedEditionId !== "__all__" &&
      !state.editions.some((e) => e.editionId === state.selectedEditionId)
    ) {
      state.selectedEditionId = state.editions[0]?.editionId || null;
    }

    el.dbBadge.textContent = `Firestore: ${data.projectId}/${data.databaseId}`;
    el.fetchedAtLabel.textContent = `最終取得: ${formatDateTime(data.fetchedAt, "Asia/Tokyo")} (JST)${data.cached ? " · cache" : ""}`;
    render();
  } catch (err) {
    setBanner(`読み込みエラー: ${err.message}`, true);
  } finally {
    state.loading = false;
    el.refreshBtn.disabled = false;
  }
}

el.refreshBtn.addEventListener("click", () => fetchEditions(true));
el.searchInput.addEventListener("input", (e) => {
  state.keyword = e.target.value;
  renderNews(getActiveItems());
});

fetchEditions(false);
