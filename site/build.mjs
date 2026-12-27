import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assetFiles } from "../scripts/asset-files.mjs";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const template = new URL("gallery.html", import.meta.url);
const brandDirectory = new URL("../assets/brand/", import.meta.url);
const logoFilename = /^jyje-([1-9]\d*)x([1-9]\d*)\.png$/;
const rawBase = "https://raw.githubusercontent.com/jyje/image-system/main/";

const copy = {
  en: {
    title: "Image System",
    description: "Categorized illustrations, diagram assets, brand marks, and linked external icons.",
    languages: "Languages",
    categoriesNav: "Categories",
    brandLabel: "Brand",
    brandTitle: "jyje logo",
    logoPreviews: "PNG size previews",
    openFile: "Open file",
    filePicker: "Image format and size",
    approved: "Approved images",
    sample: "Comparison samples",
    sampleNote: "Grouped by use case. Every vector asset ships with matching SVG and PNG files.",
    empty: "No images are available yet.",
    copyButton: "Copy URL",
    copied: "URL copied.",
    manual: "Copy the selected URL.",
    templateCredit: "Gallery template",
    externalLabel: "External links only",
    externalTitle: "Lobe Icons",
    externalCatalog: "Open catalog",
    iconVariantPicker: "Icon style variant",
  },
  ko: {
    title: "Image System",
    description: "카테고리별 일러스트·도식 에셋, 브랜드 로고, 외부 아이콘 링크 모음입니다.",
    languages: "언어",
    categoriesNav: "카테고리",
    brandLabel: "브랜드",
    brandTitle: "jyje 로고",
    logoPreviews: "PNG 크기별 미리보기",
    openFile: "파일 열기",
    filePicker: "이미지 형식과 크기",
    approved: "승인 이미지",
    sample: "비교용 샘플",
    sampleNote: "유즈케이스 카테고리별로 정리했습니다. 모든 벡터 에셋은 동일한 SVG·PNG 쌍으로 제공합니다.",
    empty: "표시할 이미지가 아직 없습니다.",
    copyButton: "URL 복사",
    copied: "URL을 복사했습니다.",
    manual: "선택된 URL을 복사하세요.",
    templateCredit: "갤러리 템플릿",
    externalLabel: "외부 링크 전용",
    externalTitle: "Lobe Icons",
    externalCatalog: "카탈로그 열기",
    iconVariantPicker: "아이콘 스타일 선택",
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

function renderActions(assetBase, directory, files, labels) {
  const rawUrl = (file) => new URL(file, new URL(directory, rawBase)).href;
  const id = `${files[0]}-file`;
  const groups = Map.groupBy(files, (file) => extname(file).slice(1).toUpperCase());
  const options = [...groups].map(([format, variants]) => `<optgroup label="${format}">
        ${variants.map((file) => `<option value="${assetBase}${file}" data-raw="${rawUrl(file)}">${file}</option>`).join("\n        ")}
      </optgroup>`).join("\n      ");
  const picker = files.length === 1
    ? `<code id="${id}">${files[0]}</code>`
    : `<select id="${id}" aria-label="${labels.filePicker}">
      ${options}
    </select>`;
  return `<div class="actions">
    ${picker}
    <button type="button" aria-describedby="${id}" data-copy="${rawUrl(files[0])}" data-copied="${labels.copied}" data-manual="${labels.manual}">${labels.copyButton}</button>
    <input type="url" aria-label="GitHub Raw URL" readonly hidden>
    <span class="copy-status" role="status"></span>
  </div>`;
}

function renderCard(asset, catalog, language, labels, assetBase) {
  const recipe = catalog.recipes[asset.recipe];
  const [width, height] = recipe.size;
  const metadata = [catalog.palettes[recipe.palette].name, catalog.styles[recipe.style].name, `${width} × ${height}`];
  return `<article class="photo-card" data-asset>
    <a class="photo-wrapper" href="${assetBase}${asset.file}" data-preview>
      <img class="photo-img" src="${assetBase}${asset.file}" width="${width}" height="${height}" alt="${escapeHtml(asset.alt[language])}" loading="lazy">
    </a>
    <div class="photo-caption">
      <p class="index-label">${escapeHtml(catalog.useCases[recipe.useCase][language])}</p>
      <h4>${escapeHtml(asset.title)}</h4>
      <p class="metadata">${escapeHtml(metadata.join(" · "))}</p>
      ${renderActions(assetBase, "gallery/assets/", assetFiles(asset), labels)}
    </div>
  </article>`;
}

function renderExternalIconCard(icon, language, labels) {
  const entries = Object.entries(icon.variants);
  const preferred = icon.variants.color ? ["color", icon.variants.color] : entries[0];
  const ordered = icon.variants.color ? [preferred, ["mono", icon.variants.mono]] : entries;
  const id = `ext-${icon.slug}-variant`;
  const picker = ordered.length === 1
    ? `<code id="${id}">${escapeHtml(icon.slug)}.svg</code>`
    : `<select id="${id}" aria-label="${labels.iconVariantPicker}">
        ${ordered.map(([variant, url]) => `<option value="${escapeHtml(url)}" data-raw="${escapeHtml(url)}">${escapeHtml(variant)} (${escapeHtml(icon.slug)})</option>`).join("\n        ")}
      </select>`;
  return `<article class="icon-card" data-asset>
    <a class="icon-preview" href="${escapeHtml(preferred[1])}" target="_blank" rel="noopener noreferrer" data-preview>
      <img src="${escapeHtml(preferred[1])}" width="48" height="48" alt="${escapeHtml(icon.name)}" loading="lazy">
    </a>
    <div class="icon-body">
      <h4>${escapeHtml(icon.name)}</h4>
      <p class="metadata">${escapeHtml(icon.usage[language])}</p>
      <div class="actions">
        ${picker}
        <button type="button" aria-describedby="${id}" data-copy="${escapeHtml(preferred[1])}" data-copied="${labels.copied}" data-manual="${labels.manual}">${labels.copyButton}</button>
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
    groups.push(`<div class="category-group" id="icons-${id}">
      <h3 class="category-title">${escapeHtml(name[language])} <span class="count">${matching.length}</span></h3>
      <div class="icon-grid">
        ${matching.map((icon) => renderExternalIconCard(icon, language, labels)).join("\n        ")}
      </div>
    </div>`);
  }
  return `<section class="external-icons" id="external-icons" aria-labelledby="external-icons-heading">
      <div class="section-heading">
        <p class="index-label">${labels.externalLabel}</p>
        <h2 id="external-icons-heading">${labels.externalTitle}</h2>
        <p>${escapeHtml(externalIcons.provider.policy[language])} <a href="${escapeHtml(externalIcons.provider.catalogUrl)}" target="_blank" rel="noopener noreferrer">${labels.externalCatalog}</a></p>
      </div>
      ${groups.join("\n      ")}
    </section>`;
}

function renderPage(markup, catalog, externalIcons, visible, logoSizes, language, labels) {
  const root = language === "en" ? "./" : "../";
  const assetBase = `${root}assets/`;
  const sections = [];
  const navLinks = [];

  for (const status of ["approved", "sample"]) {
    const assets = visible.filter((asset) => asset.status === status);
    if (!assets.length) continue;
    const categoryGroups = [];
    for (const [useCaseId, useCaseName] of Object.entries(catalog.useCases)) {
      const matching = assets.filter((asset) => catalog.recipes[asset.recipe].useCase === useCaseId);
      if (!matching.length) continue;
      const anchorId = `${status}-${useCaseId}`;
      navLinks.push(`<a href="#${anchorId}">${escapeHtml(useCaseName[language])} (${matching.length})</a>`);
      categoryGroups.push(`<div class="category-group" id="${anchorId}">
        <h3 class="category-title">${escapeHtml(useCaseName[language])} <span class="count">${matching.length}</span></h3>
        <div class="gallery-grid">
          ${matching.map((asset) => renderCard(asset, catalog, language, labels, assetBase)).join("\n          ")}
        </div>
      </div>`);
    }
    sections.push(`<section class="collection" aria-labelledby="${status}-heading">
      <div class="section-heading">
        <h2 id="${status}-heading">${labels[status]}</h2>
        ${status === "sample" ? `<p>${labels.sampleNote}</p>` : ""}
      </div>
      ${categoryGroups.join("\n      ")}
    </section>`);
  }

  if (externalIcons) {
    navLinks.push(`<a href="#external-icons">${labels.externalTitle} (${externalIcons.icons.length})</a>`);
  }
  navLinks.push(`<a href="#brand-heading">${labels.brandTitle}</a>`);

  const categoryNav = `<nav class="category-nav" aria-label="${labels.categoriesNav}">
      ${navLinks.join("\n      ")}
    </nav>`;

  const logoSteps = logoSizes.map(({ file, width, height }) => {
    const size = width === height ? `${width} px` : `${width} × ${height} px`;
    return `<li><a href="${assetBase}${file}" data-logo-size>
          <img src="${assetBase}${file}" width="${width}" height="${height}" alt="">
          <span>${size}</span>
        </a></li>`;
  });
  const values = {
    ...labels,
    language,
    root,
    englishCurrent: language === "en" ? ' aria-current="page"' : "",
    koreanCurrent: language === "ko" ? ' aria-current="page"' : "",
    categoryNav,
    collection: sections.join("\n    ") || `<p>${labels.empty}</p>`,
    externalIcons: renderExternalIconsSection(externalIcons, language, labels),
    logoSteps: logoSteps.length
      ? `<ul class="logo-steps" aria-label="${labels.logoPreviews}">\n        ${logoSteps.join("\n        ")}\n      </ul>`
      : "",
    brandActions: renderActions(assetBase, "assets/brand/", ["jyje.svg", ...logoSizes.map(({ file }) => file)], labels),
  };
  return markup.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
}

export function buildSite(catalog, assetsUrl, externalIcons = null) {
  const visible = Object.values(catalog.assets).filter((asset) => asset.status !== "archived");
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
    for (const file of visible.flatMap(assetFiles)) {
      copyFileSync(new URL(file, assetsUrl), join(assets, file));
    }
    for (const file of ["gallery.css", "gallery.js", "LICENSE.template"]) {
      copyFileSync(new URL(file, import.meta.url), join(staging, file));
    }
    mkdirSync(join(staging, "ko"));
    for (const [language, file] of [["en", "index.html"], ["ko", "ko/index.html"]]) {
      writeFileSync(join(staging, file), renderPage(markup, catalog, externalIcons, visible, logoSizes, language, copy[language]));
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
