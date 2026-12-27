import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assetFiles } from "../scripts/asset-files.mjs";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const template = new URL("gallery.html", import.meta.url);
const brandDirectory = new URL("../assets/brand/", import.meta.url);
const logoFilename = /^jyje-([1-9]\d*)x([1-9]\d*)\.png$/;
const sizedSuffix = /-([1-9]\d*)x([1-9]\d*)\.[a-z0-9]+$/i;
const rawBase = "https://raw.githubusercontent.com/jyje/image-system/main/";

const copy = {
  en: {
    title: "Image System",
    description: "Categorized illustrations, diagram assets, brand marks, and linked external icons.",
    languages: "Languages",
    categoriesNav: "Filter by category",
    allFilter: "All",
    searchLabel: "Search assets and tags",
    searchPlaceholder: "Search title, tag, or format (e.g. agent, k8s, dark, png)",
    clearSearch: "Clear",
    resetFilters: "Reset filters",
    noMatches: "No matching assets or icons found.",
    showingTemplate: "Showing {shown} of {total} items",
    brandLabel: "Brand",
    brandTitle: "jyje logo",
    logoPreviews: "PNG size previews",
    openFile: "Open file",
    approved: "Approved images",
    sample: "Comparison samples",
    sampleNote: "Filter by category or search by tag. Copy buttons appear only for available formats.",
    empty: "No images are available yet.",
    copyFormat: (label) => `Copy ${label}`,
    copiedFormat: (label) => `${label} URL copied.`,
    manual: "Copy the URL below.",
    templateCredit: "Gallery template",
    externalLabel: "External links only",
    externalTitle: "Lobe Icons",
    externalCatalog: "Open catalog",
  },
  ko: {
    title: "Image System",
    description: "카테고리별 일러스트·도식 에셋, 브랜드 로고, 외부 아이콘 링크 모음입니다.",
    languages: "언어",
    categoriesNav: "카테고리 필터",
    allFilter: "전체",
    searchLabel: "에셋 및 태그 검색",
    searchPlaceholder: "제목, 태그, 포맷 검색 (예: agent, 에이전트, k8s, dark, png)",
    clearSearch: "지우기",
    resetFilters: "필터 초기화",
    noMatches: "일치하는 에셋이나 아이콘이 없습니다.",
    showingTemplate: "전체 {total}개 중 {shown}개 표시 중",
    brandLabel: "브랜드",
    brandTitle: "jyje 로고",
    logoPreviews: "PNG 크기별 미리보기",
    openFile: "파일 열기",
    approved: "승인 이미지",
    sample: "비교용 샘플",
    sampleNote: "카테고리 필터나 태그 검색으로 바로 찾을 수 있습니다. 존재하는 파일 유형만 복사 버튼이 표시됩니다.",
    empty: "표시할 이미지가 아직 없습니다.",
    copyFormat: (label) => `${label} 복사`,
    copiedFormat: (label) => `${label} URL을 복사했습니다.`,
    manual: "아래 URL을 복사하세요.",
    templateCredit: "갤러리 템플릿",
    externalLabel: "외부 링크 전용",
    externalTitle: "Lobe Icons",
    externalCatalog: "카탈로그 열기",
  },
};

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  return value.replace(/[&<>"]/g, (character) => entities[character]);
}

function findLogoSizes() {
  const logos = [];
  for (const entry of readdirSync(brandDirectory, { withFileTypes: true })) {
    const match = logoFilename.exec(entry.name);
    if (!entry.isFile() || !match) continue;

    const width = Number(match[1]);
    const height = Number(match[2]);
    const png = readFileSync(new URL(entry.name, brandDirectory));
    assert(
      png.length >= 24 && png.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
        && png.toString("ascii", 12, 16) === "IHDR"
        && png.readUInt32BE(16) === width && png.readUInt32BE(20) === height,
      `${entry.name}: PNG dimensions must match its filename`,
    );
    logos.push({ file: entry.name, width, height });
  }
  return logos.sort((a, b) => a.width - b.width || a.height - b.height);
}

function formatButtonLabel(filename) {
  const ext = extname(filename).slice(1).toUpperCase();
  const match = sizedSuffix.exec(filename);
  if (!match) return ext;
  const [, w, h] = match;
  return w === h ? `${ext} ${w}px` : `${ext} ${w}×${h}`;
}

function renderFormatButtons(assetBase, directory, files, labels) {
  const rawUrl = (file) => new URL(file, new URL(directory, rawBase)).href;
  const buttons = files.map((file, index) => {
    const formatLabel = formatButtonLabel(file);
    const kindClass = index === 0 ? "copy-btn primary" : "copy-btn secondary";
    return `<button type="button" class="${kindClass}" data-copy="${rawUrl(file)}" data-preview-src="${assetBase}${file}" data-copied="${escapeHtml(labels.copiedFormat(formatLabel))}" data-manual="${escapeHtml(labels.manual)}">${escapeHtml(labels.copyFormat(formatLabel))}</button>`;
  });
  return `<div class="actions">
    ${buttons.join("\n    ")}
    <input type="url" aria-label="Raw URL" readonly hidden>
    <span class="copy-status" role="status"></span>
  </div>`;
}

function renderTagChips(tags) {
  return `<div class="tag-list">
      ${tags.map((tag) => `<button type="button" class="tag-chip" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`).join("\n      ")}
    </div>`;
}

function buildSearchText(parts) {
  return parts
    .flat()
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function renderCard(id, asset, catalog, language, labels, assetBase) {
  const recipe = catalog.recipes[asset.recipe];
  const [width, height] = recipe.size;
  const files = assetFiles(asset);
  const formats = [...new Set(files.map((file) => extname(file).slice(1).toLowerCase()))];
  const useCase = catalog.useCases[recipe.useCase];
  const palette = catalog.palettes[recipe.palette];
  const style = catalog.styles[recipe.style];
  const metadata = [palette.name, style.name, `${width} × ${height}`];
  const search = buildSearchText([
    id,
    asset.title,
    asset.tags,
    formats,
    recipe.useCase,
    useCase.en,
    useCase.ko,
    palette.name,
    style.name,
    asset.alt.en,
    asset.alt.ko,
  ]);
  return `<article class="photo-card" data-asset data-filter-item data-category="${escapeHtml(recipe.useCase)}" data-tags="${escapeHtml(asset.tags.join(","))}" data-search="${escapeHtml(search)}">
    <a class="photo-wrapper" href="${assetBase}${asset.file}" data-preview>
      <img class="photo-img" src="${assetBase}${asset.file}" width="${width}" height="${height}" alt="${escapeHtml(asset.alt[language])}" loading="lazy">
    </a>
    <div class="photo-caption">
      <p class="index-label">${escapeHtml(useCase[language])}</p>
      <h4>${escapeHtml(asset.title)}</h4>
      <p class="metadata">${escapeHtml(metadata.join(" · "))}</p>
      ${renderTagChips(asset.tags)}
      ${renderFormatButtons(assetBase, "gallery/assets/", files, labels)}
    </div>
  </article>`;
}

function renderExternalIconCard(icon, categoryInfo, language, labels) {
  const entries = icon.variants.color
    ? [["Color SVG", icon.variants.color], ["Mono SVG", icon.variants.mono]]
    : [["SVG", icon.variants.mono]];
  const preferred = entries[0][1];
  const buttons = entries.map(([formatLabel, url], index) => {
    const kindClass = index === 0 ? "copy-btn primary" : "copy-btn secondary";
    return `<button type="button" class="${kindClass}" data-copy="${escapeHtml(url)}" data-preview-src="${escapeHtml(url)}" data-copied="${escapeHtml(labels.copiedFormat(formatLabel))}" data-manual="${escapeHtml(labels.manual)}">${escapeHtml(labels.copyFormat(formatLabel))}</button>`;
  });
  const search = buildSearchText([
    icon.slug,
    icon.name,
    icon.tags,
    "svg",
    "lobe",
    "lobe-icons",
    "icon",
    "아이콘",
    icon.category,
    categoryInfo.en,
    categoryInfo.ko,
    icon.usage.en,
    icon.usage.ko,
    Object.keys(icon.variants),
  ]);
  return `<article class="icon-card" data-asset data-filter-item data-category="external-icons" data-tags="${escapeHtml(icon.tags.join(","))}" data-search="${escapeHtml(search)}">
    <a class="icon-preview" href="${escapeHtml(preferred)}" target="_blank" rel="noopener noreferrer" data-preview>
      <img src="${escapeHtml(preferred)}" width="48" height="48" alt="${escapeHtml(icon.name)}" loading="lazy">
    </a>
    <div class="icon-body">
      <h4>${escapeHtml(icon.name)}</h4>
      <p class="metadata">${escapeHtml(icon.usage[language])}</p>
      ${renderTagChips(icon.tags)}
      <div class="actions">
        ${buttons.join("\n        ")}
        <input type="url" aria-label="External SVG URL" readonly hidden>
        <span class="copy-status" role="status"></span>
      </div>
    </div>
  </article>`;
}

function renderExternalIconsSection(externalIcons, language, labels) {
  if (!externalIcons) return "";
  const groups = [];
  for (const [id, name] of Object.entries(externalIcons.categories)) {
    const matching = externalIcons.icons.filter((icon) => icon.category === id);
    if (!matching.length) continue;
    groups.push(`<div class="category-group" data-group>
      <h3 class="category-title">${escapeHtml(name[language])} <span class="count" data-group-count>${matching.length}</span></h3>
      <div class="icon-grid">
        ${matching.map((icon) => renderExternalIconCard(icon, name, language, labels)).join("\n        ")}
      </div>
    </div>`);
  }
  return `<section class="external-icons" id="external-icons" data-section aria-labelledby="external-icons-heading">
      <div class="section-heading">
        <p class="index-label">${labels.externalLabel}</p>
        <h2 id="external-icons-heading">${labels.externalTitle}</h2>
        <p>${escapeHtml(externalIcons.provider.policy[language])} <a href="${escapeHtml(externalIcons.provider.catalogUrl)}" target="_blank" rel="noopener noreferrer">${labels.externalCatalog}</a></p>
      </div>
      ${groups.join("\n      ")}
    </section>`;
}

function renderPage(markup, catalog, externalIcons, visibleEntries, logoSizes, language, labels) {
  const root = language === "en" ? "./" : "../";
  const assetBase = `${root}assets/`;
  const sections = [];
  const categoryTotals = new Map();

  for (const [useCaseId] of Object.entries(catalog.useCases)) {
    const count = visibleEntries.filter(([, asset]) => catalog.recipes[asset.recipe].useCase === useCaseId).length;
    if (count > 0) categoryTotals.set(useCaseId, count);
  }

  for (const status of ["approved", "sample"]) {
    const matchingStatus = visibleEntries.filter(([, asset]) => asset.status === status);
    if (!matchingStatus.length) continue;
    const categoryGroups = [];
    for (const [useCaseId, useCaseName] of Object.entries(catalog.useCases)) {
      const matching = matchingStatus.filter(([, asset]) => catalog.recipes[asset.recipe].useCase === useCaseId);
      if (!matching.length) continue;
      categoryGroups.push(`<div class="category-group" data-group>
        <h3 class="category-title">${escapeHtml(useCaseName[language])} <span class="count" data-group-count>${matching.length}</span></h3>
        <div class="gallery-grid">
          ${matching.map(([id, asset]) => renderCard(id, asset, catalog, language, labels, assetBase)).join("\n          ")}
        </div>
      </div>`);
    }
    sections.push(`<section class="collection" data-section aria-labelledby="${status}-heading">
      <div class="section-heading">
        <h2 id="${status}-heading">${labels[status]}</h2>
        ${status === "sample" ? `<p>${labels.sampleNote}</p>` : ""}
      </div>
      ${categoryGroups.join("\n      ")}
    </section>`);
  }

  const totalItems = visibleEntries.length + (externalIcons ? externalIcons.icons.length : 0) + 1;
  const filterButtons = [
    `<button type="button" class="filter-pill" data-filter="all" aria-pressed="true">${escapeHtml(labels.allFilter)} <span class="pill-count">${totalItems}</span></button>`,
  ];
  for (const [useCaseId, count] of categoryTotals.entries()) {
    const name = catalog.useCases[useCaseId][language];
    filterButtons.push(
      `<button type="button" class="filter-pill" data-filter="${escapeHtml(useCaseId)}" aria-pressed="false">${escapeHtml(name)} <span class="pill-count">${count}</span></button>`,
    );
  }
  if (externalIcons) {
    filterButtons.push(
      `<button type="button" class="filter-pill" data-filter="external-icons" aria-pressed="false">${escapeHtml(labels.externalTitle)} <span class="pill-count">${externalIcons.icons.length}</span></button>`,
    );
  }
  filterButtons.push(
    `<button type="button" class="filter-pill" data-filter="brand" aria-pressed="false">${escapeHtml(labels.brandTitle)} <span class="pill-count">1</span></button>`,
  );

  const toolbar = `<div class="gallery-toolbar">
      <div class="search-row">
        <label class="sr-only" for="gallery-search">${escapeHtml(labels.searchLabel)}</label>
        <input type="search" id="gallery-search" class="search-input" placeholder="${escapeHtml(labels.searchPlaceholder)}" autocomplete="off">
        <button type="button" id="search-clear" class="clear-btn" hidden>${escapeHtml(labels.clearSearch)}</button>
      </div>
      <div class="category-filters" role="group" aria-label="${escapeHtml(labels.categoriesNav)}">
        ${filterButtons.join("\n        ")}
      </div>
      <div class="filter-meta">
        <p id="filter-status" class="filter-status" role="status" data-template="${escapeHtml(labels.showingTemplate)}" data-total="${totalItems}">${escapeHtml(labels.showingTemplate.replace("{shown}", String(totalItems)).replace("{total}", String(totalItems)))}</p>
        <button type="button" id="filter-reset" class="reset-btn" hidden>${escapeHtml(labels.resetFilters)}</button>
      </div>
    </div>
    <p id="empty-filter-state" class="empty-filter-state" hidden>${escapeHtml(labels.noMatches)}</p>`;

  const logoSteps = logoSizes.map(({ file, width, height }) => {
    const size = width === height ? `${width} px` : `${width} × ${height} px`;
    return `<li><a href="${assetBase}${file}" data-logo-size>
          <img src="${assetBase}${file}" width="${width}" height="${height}" alt="">
          <span>${size}</span>
        </a></li>`;
  });
  const brandFiles = ["jyje.svg", ...logoSizes.map(({ file }) => file)];
  const brandTags = ["brand", "logo", "jyje", "mark", "favicon"];
  const brandSearch = buildSearchText([
    "jyje",
    "brand",
    "logo",
    "브랜드",
    "로고",
    "svg",
    "png",
    brandTags,
  ]);

  const values = {
    ...labels,
    language,
    root,
    englishCurrent: language === "en" ? ' aria-current="page"' : "",
    koreanCurrent: language === "ko" ? ' aria-current="page"' : "",
    toolbar,
    collection: sections.join("\n    ") || `<p>${labels.empty}</p>`,
    externalIcons: renderExternalIconsSection(externalIcons, language, labels),
    brandTags: renderTagChips(brandTags),
    brandTagsAttr: escapeHtml(brandTags.join(",")),
    brandSearch: escapeHtml(brandSearch),
    logoSteps: logoSteps.length
      ? `<ul class="logo-steps" aria-label="${labels.logoPreviews}">\n        ${logoSteps.join("\n        ")}\n      </ul>`
      : "",
    brandActions: renderFormatButtons(assetBase, "assets/brand/", brandFiles, labels),
  };
  return markup.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
}

export function buildSite(catalog, assetsUrl, externalIcons = null) {
  const visibleEntries = Object.entries(catalog.assets).filter(([, asset]) => asset.status !== "archived");
  const markup = readFileSync(template, "utf8");
  const logoSizes = findLogoSizes();
  mkdirSync(dist, { recursive: true });
  const staging = mkdtempSync(join(dist, ".gallery-"));
  const output = join(dist, "gallery");

  try {
    const assets = join(staging, "assets");
    mkdirSync(assets);
    for (const file of ["jyje.svg", ...logoSizes.map((logo) => logo.file)]) {
      copyFileSync(new URL(file, brandDirectory), join(assets, file));
    }
    for (const file of visibleEntries.flatMap(([, asset]) => assetFiles(asset))) {
      copyFileSync(new URL(file, assetsUrl), join(assets, file));
    }
    for (const file of ["gallery.css", "gallery.js", "LICENSE.template"]) {
      copyFileSync(new URL(file, import.meta.url), join(staging, file));
    }
    mkdirSync(join(staging, "ko"));
    for (const [language, file] of [["en", "index.html"], ["ko", "ko/index.html"]]) {
      writeFileSync(join(staging, file), renderPage(markup, catalog, externalIcons, visibleEntries, logoSizes, language, copy[language]));
    }
    copyFileSync(new URL("ko-redirect.html", import.meta.url), join(staging, "ko.html"));
    writeFileSync(join(staging, ".nojekyll"), "");

    rmSync(output, { recursive: true, force: true });
    renameSync(staging, output);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }

  console.log("Built dist/gallery/index.html and dist/gallery/ko/index.html.");
}
