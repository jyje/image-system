# Plan

[English](PLAN.md) / [한국어](PLAN-ko.md)

| Decision | Initial choice |
| --- | --- |
| Maintenance | Version palettes, styles, recipes, and assets together in Git |
| Gallery | Generate English and Korean Markdown and a static preview from the same catalog |
| Reuse | Keep approved files and previews together. Refer to the file directly or copy it into the project that needs it |
| Starter design | Use the profiles' shared red-bean accent `#680C2C`. Start with two palettes, two styles, and two original SVG samples |
| Implementation | Use Node.js 22 built-ins with Corepack and pnpm scripts, and run CI without a dependency install step |
| Language | English primary documentation with Korean translations. Use `README.md` for English and `README-ko.md` for Korean |

## Work sequence

- [x] Define the project goal and success criteria, and review public design systems.
- [x] Set up versioned palettes, styles, recipes, and samples, with a gallery build and check.
- [x] Build a static preview with direct GitHub Raw links and a copy button.
- [x] Pick the next real image needed by one of jyje's projects. Search the existing samples and recipes first.
- [ ] Make a candidate if needed, check its placement, and register the approved file and recipe. If comparing candidates helps, vary one condition at a time. (In progress: `risograph-editorial-v1`, `risograph-scene-wide-v1`, `risograph-character-card-v1`, and three approved assets `riso-duo-adlc-v1`, `riso-developer-desk-v1`, and `riso-robot-m01-v1` are registered alongside `faceless-fineline-v1`, `persona-spot-v1`, `persona-card-v1`, samples `S01`-`S03`, and `docs/persona-system.md`; `S04`-`S20` generation remains pending.)
- [ ] In a later task, reuse the file or adapt the recipe. Record the asset or recipe ID and where it was used.

Start with manual generation and the existing gallery. Add a script or search feature when a repeated task in this workflow calls for it.
