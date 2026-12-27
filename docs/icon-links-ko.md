# 외부 아이콘 링크 (Lobe Icons)

[English](icon-links.md) / [한국어](icon-links-ko.md)

서드파티 AI·클라우드·개발 도구 브랜드 아이콘은 `image-system` 저장소에 원본 파일을 보관하지 않습니다. 대신 [catalog/external-icons.json](../catalog/external-icons.json)에 검증된 외부 CDN 링크만 등록해 [gallery/README-ko.md](../gallery/README-ko.md)와 GitHub Pages 갤러리에서 실시간으로 렌더링합니다.

## 운영 원칙

- **원본 미보관, 링크 전용**: `gallery/assets/`에는 jyje 프로젝트용 자체 제작 에셋만 둡니다. `pnpm check`는 외부 아이콘 슬러그와 겹치는 로컬 파일이 존재하면 검증을 실패시킵니다.
- **검증된 정적 SVG CDN 사용**: [Lobe Icons](https://icons.lobehub.com/)를 `https://unpkg.com/@lobehub/icons-static-svg@latest/icons/<slug>.svg`(컬러 변형이 있는 경우 `<slug>-color.svg`) 링크로 참조합니다.
- **자체 벡터 에셋의 SVG + PNG 쌍 유지**: `gallery/assets/`의 자체 제작 벡터 에셋은 `pnpm render:png`로 동일한 `.svg`와 `.png` 파일을 함께 유지하고, 외부 브랜드 아이콘은 외부 SVG 링크로만 다룹니다.

## 등록된 카테고리

총 25개의 검증된 아이콘이 [catalog/external-icons.json](../catalog/external-icons.json)에 정의되어 있으며 [갤러리](../gallery/README-ko.md)에서 미리보기와 복사 가능한 링크를 바로 확인할 수 있습니다.

- **AI 모델·연구기관** (7): `openai`, `claude`, `anthropic`, `gemini`, `vertexai`, `deepseek`, `meta`
- **에이전트·추론·MLOps** (9): `mcp`, `langchain`, `langgraph`, `huggingface`, `ollama`, `vllm`, `openrouter`, `dify`, `n8n`
- **클라우드·GPU·개발 도구** (9): `nvidia`, `aws`, `azure`, `google`, `cloudflare`, `github`, `githubcopilot`, `cursor`, `vercel`
