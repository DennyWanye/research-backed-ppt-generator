# Research-Backed PPT Generator

Generate research-backed, speaker-ready, editable `.pptx` decks from a raw topic.

This repository packages a publishable skill and a minimal runnable implementation. The default profile is tuned for single-question, deep-dive knowledge-talk decks:

- `8-10` slides total
- conclusion-first narrative
- same-language research policy
- speaker notes on every slide
- polished five-slide system: `Cover`, `TOC`, `Section Divider`, `Content`, `Summary`

## Install as a Codex skill

Clone this repository into your Codex skills folder:

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
git clone <repo-url> "${CODEX_HOME:-$HOME/.codex}/skills/research-backed-ppt-generator"
cd "${CODEX_HOME:-$HOME/.codex}/skills/research-backed-ppt-generator"
npm install
```

Then invoke it with `$research-backed-ppt-generator` when asking Codex to build a PPT.

## What it does

The generator turns a raw topic into:

1. A normalized request
2. A brainstorm artifact
3. Research cards
4. A structured deck plan
5. A QA report
6. An editable `.pptx`

Intermediate artifacts are written to `output/intermediate/` so the pipeline is debuggable and extensible.

## Quick start

```bash
npm install
npm run sample
```

`npm run sample` intentionally uses low-fidelity draft mode so first-time users can verify the renderer without preparing research cards and image assets.

Generate a deck from your own input:

```bash
PPT_ALLOW_LOW_FIDELITY_DRAFT=1 npm run generate -- --input examples/en-single-topic-input.json --output output/my-deck.pptx
```

Generate a deck from externally prepared research cards and image overrides:

```bash
npm run generate -- --input examples/provider-backed-input.json --output output/provider-backed/provider-backed-deck.pptx
```

Generate from a self-contained casepack:

```bash
npm run generate -- --casepack cases/body-control-scientific
```

Import a Codex-generated image into a casepack and wire it to a slide:

```bash
npm run import-image -- --casepack cases/body-command-focus --slide s01 --generated-dir "${CODEX_HOME:-$HOME/.codex}/generated_images/<id>"
```

Prepare per-slide image2 prompts for a casepack:

```bash
npm run prepare-visuals -- --casepack cases/body-command-focus
```

By default, each run writes into a fresh timestamped folder under `output/` so previous decks are never overwritten.

## Input shape

```json
{
  "topic": "Why high-skill knowledge work is being restructured by AI",
  "audience": "knowledge-first professionals",
  "stance": "AI does not hit every role evenly; it compresses standardized cognitive work first.",
  "targetLanguage": "en-US",
  "targetPages": 9,
  "sourceSeeds": [
    {
      "title": "Future of Jobs Report 2025",
      "url": "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
      "publisher": "World Economic Forum",
      "summary": "Global employers expect AI and information processing shifts to change task composition across roles."
    }
  ]
}
```

## Output contract

- Final artifact: editable `.pptx`
- Side artifacts:
  - `normalized-request.json`
  - `brainstorm.json`
  - `research-cards.json`
  - `deck-plan.json`
  - `qa-result.json`

## Design choices

- The first version is deterministic and local-friendly by default.
- Same-language research is enforced at the request level.
- Visuals have a premium SVG fallback for smoke tests, while final-fidelity Codex runs should provide slide-specific `image2` assets through `imageOverrides`.
- Providers are intentionally narrow and swappable for future live research or image generation integrations.

## External workflow integration

You can use this repository as the final rendering layer after a separate research or image-generation workflow.

- External research: provide `researchCardsPath` with a JSON array shaped like [examples/provider-research-cards.json](examples/provider-research-cards.json)
- External images: provide `imageOverrides` keyed by slide id such as `s01`, `s04`, or `s09`
- Provider metadata is written to `output/intermediate/provider-report.json`

Reference: [references/provider-integration.md](references/provider-integration.md)

## Codex-assisted workflow

Inside Codex, the strongest workflow is:

`头脑风暴 -> $deep-research -> 改大纲与 research-cards -> image2 每页生图 -> casepack -> deck`

Important:

- `$deep-research` and built-in `image2` are Codex-session capabilities
- this repository does not invoke them directly from the Node CLI
- instead, Codex writes their outputs into a casepack, and the repo renders the final editable `.pptx`
- for claim-heavy decks, the intended run is not complete until research has validated or corrected the thesis
- for final-fidelity deck tests, the intended run is not complete until each slide has a matching `image2` background asset

References:

- [references/codex-assisted-workflow.md](references/codex-assisted-workflow.md)
- [templates/codex-casepack/README.md](templates/codex-casepack/README.md)

## Repository map

- [SKILL.md](SKILL.md): reusable skill workflow
- [references/design-system.md](references/design-system.md): visual rules
- [references/quality-bar.md](references/quality-bar.md): success criteria
- [references/casepack-workflow.md](references/casepack-workflow.md): source-rich topic folder convention
- [references/codex-assisted-workflow.md](references/codex-assisted-workflow.md): Codex session overlay for deep-research and image2

## Limitations

- The built-in research stage is scaffolded for deterministic offline-friendly generation. For production-grade citation quality, plug in a live research provider.
- The default visual system is intentionally polished but still template-driven; external image providers can raise the ceiling further.
