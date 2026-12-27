# Persona Illustration System

[English](persona-system.md) / [한국어](persona-system-ko.md)

This guide defines the faceless fine-line developer persona (`faceless-fineline-v1`) and its 20 situational scenes for use across personal profiles, technical writing, presentations, documentation, and product UI.

Active comparison specimens live in [catalog/catalog.json](../catalog/catalog.json) and [gallery/README.md](../gallery/README.md). The structured 20-scene blueprint lives in [catalog/persona-scenes.json](../catalog/persona-scenes.json). See [curation.md](curation.md) for approval criteria and [references.md](references.md) for design-system background.

## Character specification (`faceless-fineline-v1`)

Lock these visual attributes so every scene stays recognizable as one coherent persona while swapping only pose and props:

- **Proportions**: 5.5-6 heads. Always show the full body from hair to neat shoes with generous pure white margin (`15-20%` padding on all sides).
- **Line quality**: Crisp, uniform thin ink line (~0.3mm technical fineliner feel) in `#193747` on `#FFFFFF`. Keep all figure interiors open white - zero color fills on hair, skin, clothing, trousers, or shoes, and zero shading, hatching, gradients, or drop shadows.
- **Head and face**: Faceless blank face (omit eyes, eyebrows, nose, and mouth). Preserve the clean head silhouette, simple ear outline, soft side-parted short hair, and thin glasses.
- **Wardrobe**:
  - **Baseline (`S01`)**: Thin round glasses, neat mock-neck knit sweater, neatly pressed tapered trousers, and plain minimalist sneakers.
  - **Outerwear variants (`S02`, `S03`)**: Open collarless chore jacket or casual tailored blazer over a crewneck tee, neat straight trousers, and minimal derby shoes. Use the baseline outfit when strict single-outfit continuity matters across a sequence; outerwear variants fit formal overview or architecture scenes.
- **Seated framing**: Place seated poses on an open wireframe stool and slender side stand so neat trousers and neat shoes stay completely visible.

## Color usage tiers (`profile-light-v1` and `profile-dark-v1`)

Keep the developer figure itself uncolored line art across every scene. Introduce `profile-light-v1` and `profile-dark-v1` colors strictly by visual-emphasis tier so illustrations support nearby text rather than compete with it.

| Tier | Light palette (`profile-light-v1`) | Dark palette (`profile-dark-v1`) | Intended placement |
| --- | --- | --- | --- |
| **Tier 0 - Monochrome line** | 100% `#193747` line on `#FFFFFF` | 100% `#E8F0F3` line on `#13242E` | Reading-first spaces such as technical posts, wiki notes, README prose, and quiet profile intros (`S01`, `S02`, `S13`). |
| **Tier 1 - Prop accent line** | Figure in `#193747` line; active prop, link, curve, or fault highlight ONLY in `#680C2C` line (zero fills) | Figure in `#E8F0F3` line; active prop line in `#F0A6BF` | System diagrams, multi-agent or pipeline flows, cluster ops, debugging highlights, and 404 endpoints (`S03`, `S05`-`S11`, `S14`, `S18`, `S19`). |
| **Tier 2 - Subtle backdrop tint** | Figure remains uncolored `#193747` line; add one restrained `#F3F6F7` surface or `#FBE1E9` soft tint shape behind the focal prop or right-side panel plus one `#680C2C` accent stroke | Figure in `#E8F0F3`; backdrop in `#1D343F` or `#365360`; accent stroke in `#F0A6BF` | High-anchor moments such as landing heroes, empty states aligned with `quiet-tray-v1`, milestone markers, wide presentation covers (`persona-card-v1`), and release notices (`S04`, `S12`, `S15`-`S17`, `S20`). |

### Color guardrails

- Never fill the character's hair, skin, clothes, trousers, or shoes with solid color.
- Avoid introducing bright semantic alert colors (green, yellow, red). Keep `#193747` neutral and let `#680C2C` carry the single focal signal in debugging (`S18`) or status scenes (`S10`, `S11`, `S20`).
- Keep `#FBE1E9` tint areas under ~15% of the canvas so line art stays primary.
- In final approved SVG exports, separate figure strokes (`ink`) and accent prop strokes (`accent`) into dedicated `<g>` groups so every asset adapts cleanly to `profile-dark-v1`.

## 20 situational samples (`S01`-`S20`)

Three samples (`S01`-`S03`) are registered as comparison samples in [gallery/README.md](../gallery/README.md). The remaining 17 (`S04`-`S20`) hold stable planned IDs and recipes in [catalog/persona-scenes.json](../catalog/persona-scenes.json) for phased production.

### A. Profile and core actions

| Scene | Asset ID | Status | Recipe | Color tier | Placement | Pose and props |
| --- | --- | --- | --- | --- | --- | --- |
| **S01** | `persona-coding-stool-v1` | `sample` | `persona-spot-v1` | Tier 0 | Profile intro and coding articles | Seated on an open wireframe stool typing calmly on a slim laptop on a thin-leg stand. |
| **S02** | `persona-design-tablet-v1` | `sample` | `persona-spot-v1` | Tier 0 | Architecture review and design notes | Standing holding a slim tablet and sketching or annotating with a stylus. |
| **S03** | `persona-build-nodes-v1` | `sample` | `persona-spot-v1` | Tier 1 | Platform and systems overview | Standing holding a `#680C2C` wireframe cube connected via dashed lines to floating nodes. |
| **S04** | `persona-milestones-badges-v1` | `planned` | `persona-spot-v1` | Tier 2 | Career timeline and credentials | Standing gesturing toward stacked wireframe milestone markers with `#FBE1E9` + `#680C2C` highlight on the top badge. |

### B. AI and data workflows

| Scene | Asset ID | Status | Recipe | Color tier | Placement | Pose and props |
| --- | --- | --- | --- | --- | --- | --- |
| **S05** | `persona-agent-team-v1` | `planned` | `persona-spot-v1` | Tier 1 | Multi-agent architecture and guides | Directing three floating wireframe agent diamonds linked by `#680C2C` dashed message arcs. |
| **S06** | `persona-chat-ops-v1` | `planned` | `persona-spot-v1` | Tier 1 | Chat-driven workflows and onboarding | Holding a slim mobile frame beside two wireframe chat bubbles and a `#680C2C` verification check. |
| **S07** | `persona-ml-pipeline-v1` | `planned` | `persona-spot-v1` | Tier 1 | ML pipelines and workflow automation | Guiding a four-stage wireframe workflow DAG with `#680C2C` active stage and arrows. |
| **S08** | `persona-spatial-twin-v1` | `planned` | `persona-spot-v1` | Tier 1 | Spatial computing and 3D mapping | Examining a floating isometric wireframe terrain and building grid with `#680C2C` landmark contours. |

### C. Infrastructure and operations

| Scene | Asset ID | Status | Recipe | Color tier | Placement | Pose and props |
| --- | --- | --- | --- | --- | --- | --- |
| **S09** | `persona-home-cluster-v1` | `planned` | `persona-spot-v1` | Tier 1 | Cluster setup and hardware lab guides | Assembling a stacked multi-node rack on an open shelf with a `#680C2C` compute node link. |
| **S10** | `persona-gitops-sync-v1` | `planned` | `persona-spot-v1` | Tier 1 | Continuous delivery and state sync | Connecting a branch fork to a hexagon cluster node via a `#680C2C` circular sync arrow. |
| **S11** | `persona-observability-v1` | `planned` | `persona-spot-v1` | Tier 1 | Monitoring dashboards and ops notes | Inspecting a frameless floating time-series chart with a `#680C2C` plotted metric curve. |
| **S12** | `persona-hybrid-balance-v1` | `planned` | `persona-spot-v1` | Tier 2 | Hybrid architecture and cost balance | Balancing a wireframe cloud tray and on-premise server box over a `#F3F6F7` surface and `#680C2C` fulcrum. |

### D. Writing, curation, and talks

| Scene | Asset ID | Status | Recipe | Color tier | Placement | Pose and props |
| --- | --- | --- | --- | --- | --- | --- |
| **S13** | `persona-digital-garden-v1` | `planned` | `persona-spot-v1` | Tier 0 | Technical writing, wiki notes, archives | Holding an open slim notebook as linked wireframe note cards drift upward. |
| **S14** | `persona-pilot-curation-v1` | `planned` | `persona-spot-v1` | Tier 1 | Experiment indexes and starter templates | Sorting three wireframe experiment cards and lifting one `#680C2C` highlighted card. |
| **S15** | `persona-presenting-board-v1` | `planned` | `persona-card-v1` | Tier 2 | Presentation covers and wide headers | Standing on the right third over a `#F3F6F7` panel gesturing toward open left title space. |
| **S16** | `persona-curating-gallery-v1` | `planned` | `persona-spot-v1` | Tier 2 | Design reviews and asset curation | Comparing two floating frames and marking the approved `#680C2C` / `#FBE1E9` frame with a fine pen. |

### E. Product UI and feedback states

| Scene | Asset ID | Status | Recipe | Color tier | Placement | Pose and props |
| --- | --- | --- | --- | --- | --- | --- |
| **S17** | `persona-empty-state-v1` | `planned` | `persona-spot-v1` | Tier 2 | Empty collections and first-run screens | Standing calmly beside an empty wireframe tray backed by `#F3F6F7` / `#FBE1E9` and a `#680C2C` spark dot matching `quiet-tray-v1`. |
| **S18** | `persona-debugging-v1` | `planned` | `persona-spot-v1` | Tier 1 | Postmortems and troubleshooting guides | Holding a wireframe magnifier over a floating log block with one `#680C2C` highlighted line. |
| **S19** | `persona-not-found-v1` | `planned` | `persona-spot-v1` | Tier 1 | 404 routes and maintenance fallbacks | Holding a folded wireframe map looking at a dotted path ending in a `#680C2C` open circle. |
| **S20** | `persona-shipped-v1` | `planned` | `persona-spot-v1` | Tier 2 | Release notes and completion states | Holding a compact wireframe release box with a `#680C2C` rising checkmark spark over a tiny `#FBE1E9` halo. |

## Production workflow for remaining scenes

1. Generate in small batches (3-4 scenes per category) anchored to `persona-coding-stool-v1.png` (5.5-6 heads, faceless, `#193747` ink).
2. Stage raw batches and experiment notes under `temp/` first. Check head-to-body ratio, unbroken glasses rims, pure `#FFFFFF` background, and `#680C2C` restraint.
3. Export approved scenes as clean PNGs and layered SVGs (`ink` and `accent` groups) for light and dark reuse.
4. Register reviewed assets in `catalog/catalog.json`, update their status in `catalog/persona-scenes.json`, and run `pnpm build && pnpm check`.
