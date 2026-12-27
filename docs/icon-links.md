# External Icon Links (Lobe Icons)

[English](icon-links.md) / [한국어](icon-links-ko.md)

Third-party AI, cloud, and developer brand icons are never stored as local files in `image-system`. Instead, they are cataloged as external CDN links in [catalog/external-icons.json](../catalog/external-icons.json) and rendered live in [gallery/README.md](../gallery/README.md) and the static GitHub Pages gallery.

## Governance rules

- **Link only, never store originals**: Keep `gallery/assets/` strictly for original assets authored for jyje projects. `pnpm check` rejects any local file whose name matches a cataloged external icon slug.
- **Verified static SVG CDN**: Reference [Lobe Icons](https://icons.lobehub.com/) via `https://unpkg.com/@lobehub/icons-static-svg@latest/icons/<slug>.svg` (and `<slug>-color.svg` where a color variant exists).
- **SVG + PNG pairing applies to owned assets**: Every original vector asset in `gallery/assets/` ships as matching `.svg` and `.png` files (`pnpm render:png`). External brand icons remain external SVG links.

## Cataloged categories

All 25 curated icons live in [catalog/external-icons.json](../catalog/external-icons.json) and render live with copyable URLs in the [gallery](../gallery/README.md#external-icon-links-lobe-icons):

- **AI models and labs** (7): `openai`, `claude`, `anthropic`, `gemini`, `vertexai`, `deepseek`, `meta`
- **Agent frameworks and inference** (9): `mcp`, `langchain`, `langgraph`, `huggingface`, `ollama`, `vllm`, `openrouter`, `dify`, `n8n`
- **Cloud, GPU, and developer tools** (9): `nvidia`, `aws`, `azure`, `google`, `cloudflare`, `github`, `githubcopilot`, `cursor`, `vercel`
