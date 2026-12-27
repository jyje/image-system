import assert from "node:assert/strict";
import { existsSync, lstatSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { buildSite } from "../site/build.mjs";
import { assetFiles } from "./asset-files.mjs";

const catalogUrl = new URL("../catalog/catalog.json", import.meta.url);
const externalIconsUrl = new URL("../catalog/external-icons.json", import.meta.url);
const galleryUrl = new URL("../gallery/", import.meta.url);
const assetsUrl = new URL("assets/", galleryUrl);
const versionedId = /^[a-z0-9]+(?:-[a-z0-9]+)*-v[1-9][0-9]*$/;
const slugId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imageExtensions = ["svg", "gif", "png", "jpg", "jpeg", "webp", "avif"];

const locales = {
  en: {
    file: "README.md",
    title: "Image Gallery",
    resources: "[Catalog](../catalog/catalog.json) · [External Icons](../catalog/external-icons.json) · [Curation and review](../docs/curation.md)",
    defaultPalette: "Default palette",
    accent: "Accent",
    approved: "Approved assets",
    noApproved: "There are no approved assets yet.",
    sample: "Comparison samples",
    noSamples: "There are no comparison samples yet.",
    images: "Image files",
    palette: "Palette",
    style: "Style",
    avoid: "Avoid",
    recipe: "Recipe",
    tags: "Tags",
    source: "Source",
    rights: "Reuse terms",
    externalIcons: "External icon links",
    iconCol: "Icon",
    nameCol: "Name",
    usageCol: "Use case",
    tagsCol: "Tags",
    linksCol: "External SVG links",
  },
  ko: {
    file: "README-ko.md",
    title: "이미지 갤러리",
    resources: "[카탈로그](../catalog/catalog.json) · [외부 아이콘](../catalog/external-icons.json) · [등록과 검수](../docs/curation-ko.md)",
    defaultPalette: "기본 팔레트",
    accent: "강조색",
    approved: "승인 자산",
    noApproved: "승인된 이미지가 아직 없습니다.",
    sample: "비교용 샘플",
    noSamples: "등록된 샘플이 아직 없습니다.",
    images: "이미지 파일",
    palette: "팔레트",
    style: "스타일",
    avoid: "피할 표현",
    recipe: "레시피",
    tags: "태그",
    source: "제작 출처",
    rights: "재사용 범위",
    externalIcons: "외부 아이콘 링크",
    iconCol: "미리보기",
    nameCol: "이름",
    usageCol: "활용 맥락",
    tagsCol: "태그",
    linksCol: "외부 SVG 링크",
  },
};

function requireText(value, label) {
  assert(
    typeof value === "string" && value.trim() && !/[\r\n]/.test(value),
    `${label} must be non-empty text on one line`,
  );
}

function entries(record, label) {
  assert(record && typeof record === "object" && !Array.isArray(record), `${label} must be an object`);
  return Object.entries(record);
}

function requireTranslation(value, label) {
  assert(value && typeof value === "object" && !Array.isArray(value), `${label} must have English and Korean text`);
  for (const language of Object.keys(locales)) {
    requireText(value[language], `${label}.${language}`);
  }
}

function requireHttpsUrl(value, label) {
  requireText(value, label);
  assert(value.startsWith("https://"), `${label} must be an https:// URL`);
}

function requireTags(tags, label) {
  assert(Array.isArray(tags) && tags.length > 0, `${label} must be a non-empty array of tags`);
  const seen = new Set();
  for (const tag of tags) {
    requireText(tag, `${label} item`);
    assert(slugId.test(tag), `${label}: invalid tag ${tag}`);
    assert(!seen.has(tag), `${label}: duplicate tag ${tag}`);
    seen.add(tag);
  }
}

function versionedEntries(record, label) {
  return entries(record, label).map(([id, value]) => {
    requireText(id, label);
    assert(versionedId.test(id), `${label}: invalid ID ${id}`);
    entries(value, id);
    return [id, value];
  });
}

function validate({ defaultPalette, useCases, palettes, styles, recipes, assets }) {
  for (const [id, name] of entries(useCases, "useCases")) {
    assert(slugId.test(id) && !/\s/.test(id), `Invalid use case: ${id}`);
    requireTranslation(name, id);
  }

  for (const [id, palette] of versionedEntries(palettes, "palettes")) {
    requireText(palette.name, `${id}.name`);
    const colors = entries(palette.colors, `${id}.colors`);
    assert(Object.hasOwn(palette.colors, "accent"), `${id} needs an accent color`);
    for (const [role, hex] of colors) {
      assert(/^[a-z]+(?:-[a-z]+)*$/.test(role) && !/\s/.test(role), `${id}: invalid role ${role}`);
      assert(typeof hex === "string" && /^#[\dA-Fa-f]{6}$/.test(hex) && hex.length === 7, `${id}: invalid color for ${role}`);
    }
  }
  assert(typeof defaultPalette === "string" && Object.hasOwn(palettes, defaultPalette), "Unknown default palette");

  for (const [id, style] of versionedEntries(styles, "styles")) {
    requireText(style.name, `${id}.name`);
    for (const field of ["direction", "avoid"]) {
      requireTranslation(style[field], `${id}.${field}`);
    }
  }

  for (const [id, recipe] of versionedEntries(recipes, "recipes")) {
    for (const [field, options] of Object.entries({ useCase: useCases, palette: palettes, style: styles })) {
      assert(typeof recipe[field] === "string" && Object.hasOwn(options, recipe[field]), `${id}: unknown ${field} ${recipe[field]}`);
    }
    assert(
      Array.isArray(recipe.size) && recipe.size.length === 2
        && recipe.size.every((dimension) => Number.isSafeInteger(dimension) && dimension > 0),
      `${id}: size must be [width, height] in positive pixels`,
    );
    requireTranslation(recipe.composition, `${id}.composition`);
  }

  for (const [id, asset] of versionedEntries(assets, "assets")) {
    requireText(asset.title, `${id}.title`);
    for (const field of ["alt", "source", "rights"]) {
      requireTranslation(asset[field], `${id}.${field}`);
    }
    requireTags(asset.tags, `${id}.tags`);
    assert(["sample", "approved", "archived"].includes(asset.status), `${id}: invalid status`);
    assert(typeof asset.recipe === "string" && Object.hasOwn(recipes, asset.recipe), `${id}: unknown recipe ${asset.recipe}`);
    assert(asset.variants === undefined || Array.isArray(asset.variants), `${id}: variants must be an array`);
    const files = assetFiles(asset);
    assert(new Set(files).size === files.length, `${id}: duplicate image file`);
    const sizedVariant = new RegExp(`^${id}-[1-9]\\d*x[1-9]\\d*\\.(?:${imageExtensions.join("|")})$`);
    for (const [index, filename] of files.entries()) {
      requireText(filename, `${id}.file`);
      assert(
        imageExtensions.some((ext) => filename === `${id}.${ext}`) || (index > 0 && sizedVariant.test(filename)),
        `${id}: use the asset ID and a supported extension, with an optional width×height suffix for variants`,
      );
      const file = lstatSync(new URL(filename, assetsUrl), { throwIfNoEntry: false });
      assert(file?.isFile() && file.size > 0, `${id}: missing or empty asset ${filename}`);
    }
  }
}

function validateExternalIcons(data) {
  if (!data) return;
  entries(data, "externalIcons");
  entries(data.provider, "externalIcons.provider");
  requireText(data.provider.name, "externalIcons.provider.name");
  requireHttpsUrl(data.provider.catalogUrl, "externalIcons.provider.catalogUrl");
  requireHttpsUrl(data.provider.repositoryUrl, "externalIcons.provider.repositoryUrl");
  requireTranslation(data.provider.policy, "externalIcons.provider.policy");

  for (const [id, name] of entries(data.categories, "externalIcons.categories")) {
    assert(slugId.test(id), `Invalid external icon category: ${id}`);
    requireTranslation(name, `externalIcons.categories.${id}`);
  }

  assert(Array.isArray(data.icons) && data.icons.length > 0, "externalIcons.icons must be a non-empty array");
  const localFiles = readdirSync(assetsUrl);
  const seen = new Set();
  for (const icon of data.icons) {
    entries(icon, "externalIcons.icon");
    requireText(icon.slug, "externalIcons.icon.slug");
    assert(slugId.test(icon.slug), `Invalid external icon slug: ${icon.slug}`);
    assert(!seen.has(icon.slug), `Duplicate external icon slug: ${icon.slug}`);
    seen.add(icon.slug);
    requireText(icon.name, `${icon.slug}.name`);
    assert(Object.hasOwn(data.categories, icon.category), `${icon.slug}: unknown category ${icon.category}`);
    requireTranslation(icon.usage, `${icon.slug}.usage`);
    requireTags(icon.tags, `${icon.slug}.tags`);
    const variants = entries(icon.variants, `${icon.slug}.variants`);
    assert(Object.hasOwn(icon.variants, "mono"), `${icon.slug}: mono variant is required`);
    for (const [variant, url] of variants) {
      assert(["mono", "color"].includes(variant), `${icon.slug}: invalid variant ${variant}`);
      requireHttpsUrl(url, `${icon.slug}.variants.${variant}`);
      assert(url.endsWith(".svg"), `${icon.slug}.variants.${variant} must be an .svg URL`);
    }
    const vendored = localFiles.find((file) => file.startsWith(`${icon.slug}.`) || file.startsWith(`${icon.slug}-`));
    assert(!vendored, `${icon.slug}: external icon originals must never be stored locally (found ${vendored})`);
  }
}

function escapeText(value) {
  return value.replace(/[&<>"'`*_[\]~\\]/g, (character) => `&#${character.codePointAt(0)};`);
}

function renderCard(asset, { recipes, palettes, styles }, language, labels) {
  const recipe = recipes[asset.recipe];
  const palette = palettes[recipe.palette];
  const style = styles[recipe.style];
  const colors = Object.entries(palette.colors).map(([role, hex]) => `${role} \`${hex}\``);
  const file = `assets/${asset.file}`;
  const links = assetFiles(asset).map((filename) => `[${filename}](assets/${filename})`);
  const tagList = asset.tags.map((tag) => `\`#${tag}\``).join(" · ");

  return [
    `#### ${escapeText(asset.title)}`,
    `<img src="${file}" width="360" alt="${escapeText(asset.alt[language])}">`,
    [
      `- ${labels.images} · ${links.join(" · ")} · ${recipe.size.join(" × ")} px`,
      `- ${labels.tags} · ${tagList}`,
      `- ${labels.palette} ${escapeText(palette.name)} (\`${recipe.palette}\`) · ${colors.join(" · ")}`,
      `- ${labels.style} ${escapeText(style.name)} (\`${recipe.style}\`) · ${escapeText(style.direction[language])}`,
      `- ${labels.avoid} · ${escapeText(style.avoid[language])}`,
      `- ${labels.recipe} \`${asset.recipe}\` · ${escapeText(recipe.composition[language])}`,
      `- ${labels.source} · ${escapeText(asset.source[language])}`,
      `- ${labels.rights} · ${escapeText(asset.rights[language])}`,
    ].join("\n"),
  ].join("\n\n");
}

function renderExternalIconsMarkdown(externalIcons, language, labels) {
  if (!externalIcons) return [];
  const blocks = [
    `## ${labels.externalIcons} (${escapeText(externalIcons.provider.name)})`,
    `${escapeText(externalIcons.provider.policy[language])} [${escapeText(externalIcons.provider.name)}](${externalIcons.provider.catalogUrl})`,
  ];
  for (const [id, name] of Object.entries(externalIcons.categories)) {
    const matching = externalIcons.icons.filter((icon) => icon.category === id);
    if (matching.length === 0) continue;
    const rows = matching.map((icon) => {
      const previewUrl = icon.variants.color ?? icon.variants.mono;
      const tags = icon.tags.map((tag) => `\`#${tag}\``).join(" ");
      const links = Object.entries(icon.variants).map(([variant, url]) => `[${variant}](${url})`).join(" · ");
      return `| <img src="${previewUrl}" width="24" height="24" alt="${escapeText(icon.name)}"> | ${escapeText(icon.name)} (\`${icon.slug}\`) | ${escapeText(icon.usage[language])} | ${tags} | ${links} |`;
    });
    blocks.push(
      `### ${escapeText(name[language])}`,
      [
        `| ${labels.iconCol} | ${labels.nameCol} | ${labels.usageCol} | ${labels.tagsCol} | ${labels.linksCol} |`,
        "| :---: | --- | --- | --- | --- |",
        ...rows,
      ].join("\n"),
    );
  }
  return blocks;
}

function render(catalog, externalIcons, language, labels) {
  const palette = catalog.palettes[catalog.defaultPalette];
  const sections = [
    `# ${labels.title}`,
    "<!-- Generated from catalog/catalog.json by scripts/gallery.mjs. -->",
    "[English](README.md) / [한국어](README-ko.md)",
    labels.resources,
    `${labels.defaultPalette} ${escapeText(palette.name)} (\`${catalog.defaultPalette}\`) · ${labels.accent} \`${palette.colors.accent}\``,
  ];
  for (const [status, title, empty] of [
    ["approved", labels.approved, labels.noApproved],
    ["sample", labels.sample, labels.noSamples],
  ]) {
    sections.push(`## ${title}`);
    const visible = Object.values(catalog.assets).filter((asset) => asset.status === status);
    if (visible.length === 0) {
      sections.push(empty);
    }
    for (const [id, name] of Object.entries(catalog.useCases)) {
      const matching = visible.filter((asset) => catalog.recipes[asset.recipe].useCase === id);
      if (matching.length === 0) continue;
      sections.push(`### ${escapeText(name[language])}`, ...matching.map((asset) => renderCard(asset, catalog, language, labels)));
    }
  }
  sections.push(...renderExternalIconsMarkdown(externalIcons, language, labels));
  return `${sections.join("\n\n")}\n`;
}

function updateMarkdown(catalog, externalIcons, mode) {
  for (const [language, labels] of Object.entries(locales)) {
    const output = new URL(labels.file, galleryUrl);
    const markdown = render(catalog, externalIcons, language, labels);
    if (mode === "build") {
      writeFileSync(output, markdown);
      console.log(`Updated gallery/${labels.file}.`);
    } else {
      assert(
        existsSync(output) && readFileSync(output, "utf8") === markdown,
        `gallery/${labels.file} is missing or out of date. Run pnpm build.`,
      );
    }
  }
  if (mode === "check") {
    const iconCount = externalIcons ? externalIcons.icons.length : 0;
    console.log(`English and Korean gallery checks passed (${Object.keys(catalog.assets).length} assets, ${iconCount} external icon links).`);
  }
}

try {
  const [mode, ...extraArgs] = process.argv.slice(2);
  assert(["build", "check", "site"].includes(mode) && extraArgs.length === 0, "Usage: node scripts/gallery.mjs <build|check|site>");
  const catalog = JSON.parse(readFileSync(catalogUrl, "utf8"));
  const externalIcons = existsSync(externalIconsUrl) ? JSON.parse(readFileSync(externalIconsUrl, "utf8")) : null;
  validate(catalog);
  validateExternalIcons(externalIcons);
  if (mode === "site") {
    buildSite(catalog, assetsUrl, externalIcons);
  } else {
    updateMarkdown(catalog, externalIcons, mode);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
