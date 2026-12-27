const searchInput = document.getElementById("gallery-search");
const searchClear = document.getElementById("search-clear");
const filterReset = document.getElementById("filter-reset");
const filterStatus = document.getElementById("filter-status");
const emptyState = document.getElementById("empty-filter-state");
const filterPills = [...document.querySelectorAll(".filter-pill[data-filter]")];
const filterItems = [...document.querySelectorAll("[data-filter-item]")];
const categoryGroups = [...document.querySelectorAll("[data-group]")];
const sections = [...document.querySelectorAll("[data-section]")];
const tagChips = [...document.querySelectorAll(".tag-chip[data-tag]")];

let activeCategory = "all";

function parseTokens(value) {
  return value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.replace(/^#/, ""))
    .filter(Boolean);
}

function applyFilters() {
  const query = searchInput ? searchInput.value : "";
  const tokens = parseTokens(query);
  let shownCount = 0;

  for (const item of filterItems) {
    const category = item.dataset.category || "";
    const haystack = item.dataset.search || "";
    const matchesCategory = activeCategory === "all" || category === activeCategory;
    const matchesQuery = tokens.length === 0 || tokens.every((token) => haystack.includes(token));
    const visible = matchesCategory && matchesQuery;
    item.hidden = !visible;
    if (visible) shownCount += 1;
  }

  for (const group of categoryGroups) {
    const visibleInGroup = group.querySelectorAll("[data-filter-item]:not([hidden])").length;
    group.hidden = visibleInGroup === 0;
    const countBadge = group.querySelector("[data-group-count]");
    if (countBadge) countBadge.textContent = String(visibleInGroup);
  }

  for (const section of sections) {
    const visibleInSection = section.querySelectorAll("[data-filter-item]:not([hidden])").length;
    section.hidden = visibleInSection === 0;
  }

  for (const pill of filterPills) {
    pill.setAttribute("aria-pressed", String(pill.dataset.filter === activeCategory));
  }

  const singleTag = tokens.length === 1 ? tokens[0] : "";
  for (const chip of tagChips) {
    chip.classList.toggle("is-active", Boolean(singleTag && chip.dataset.tag === singleTag));
  }

  if (searchClear) searchClear.hidden = query.trim().length === 0;
  const isFiltered = activeCategory !== "all" || tokens.length > 0;
  if (filterReset) filterReset.hidden = !isFiltered;
  if (emptyState) emptyState.hidden = shownCount > 0;
  if (filterStatus) {
    const template = filterStatus.dataset.template || "{shown}/{total}";
    const total = filterStatus.dataset.total || String(filterItems.length);
    filterStatus.textContent = template
      .replace("{shown}", String(shownCount))
      .replace("{total}", total);
  }
}

for (const pill of filterPills) {
  pill.addEventListener("click", () => {
    activeCategory = pill.dataset.filter || "all";
    applyFilters();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

if (searchClear) {
  searchClear.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    applyFilters();
  });
}

if (filterReset) {
  filterReset.addEventListener("click", () => {
    activeCategory = "all";
    if (searchInput) searchInput.value = "";
    applyFilters();
  });
}

// Clickable tag chips toggle tag search
document.addEventListener("click", (event) => {
  const chip = event.target.closest(".tag-chip[data-tag]");
  if (!chip || !searchInput) return;
  const tag = chip.dataset.tag || "";
  const current = parseTokens(searchInput.value);
  searchInput.value = current.length === 1 && current[0] === tag ? "" : `#${tag}`;
  applyFilters();
});

// Brand logo size preview clicks update the open-file link & highlight
for (const step of document.querySelectorAll("[data-logo-size]")) {
  step.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const asset = step.closest("[data-asset]");
    const href = step.getAttribute("href");
    const preview = asset?.querySelector("[data-preview]");
    if (preview && href) preview.href = href;
    for (const other of asset.querySelectorAll("[data-logo-size]")) {
      other.setAttribute("aria-current", String(other === step));
    }
  });
}

// Direct format copy buttons (SVG, PNG, Color SVG, Mono SVG, etc.)
document.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy]");
  if (!button) return;

  const asset = button.closest("[data-asset]");
  const actions = button.closest(".actions");
  const url = button.dataset.copy;
  const previewSrc = button.dataset.previewSrc;
  const fallback = actions.querySelector("input");
  const status = actions.querySelector('[role="status"]');

  if (asset && previewSrc) {
    const preview = asset.querySelector("[data-preview]");
    const img = preview?.querySelector("img");
    if (preview) preview.href = previewSrc;
    if (img) img.src = previewSrc;
    for (const step of asset.querySelectorAll("[data-logo-size]")) {
      step.setAttribute("aria-current", String(step.getAttribute("href") === previewSrc));
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    fallback.hidden = true;
    status.textContent = button.dataset.copied;
  } catch {
    fallback.value = url;
    fallback.hidden = false;
    fallback.select();
    status.textContent = button.dataset.manual;
  }
});

applyFilters();
