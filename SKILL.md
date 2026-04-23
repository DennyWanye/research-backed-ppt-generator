---
name: research-backed-ppt-generator
description: Generate research-backed, speaker-ready, editable PowerPoint decks from raw topics. Use when Codex needs to create, revise, or render a PPT/PPTX presentation with deep-research-backed claims, per-slide image2 visuals, speaker notes, casepacks, QA checks, and an editable .pptx output.
---

# Research-Backed PPT Generator

Use this skill when you need to turn a raw topic into a research-backed, speaker-ready, editable `.pptx` presentation.

## Default posture in Codex

When this skill is used inside a live Codex session, treat the repository as the rendering and packaging layer, not the full thinking layer.

Unless the user explicitly says to skip them, the expected Codex-session path is:

1. clarify the thesis and audience in-session
2. run `$deep-research` to test whether the thesis is correct, how strong it is, and where the boundary conditions are
3. rewrite the deck outline and `research-cards.json` from the research findings
4. generate one `image2` background image per slide, with prompts tied to that slide's argument
5. assemble a casepack
6. render the final editable `.pptx` with this repository

If the user says the PPT is only for testing, still follow the same research -> outline -> image -> render flow. In that case, the generated deck is the acceptance test for the local skill.

## Hard gate for claim-heavy decks

For scientific, explanatory, or claim-heavy decks:

- do not rely on the built-in deterministic card synthesis as the final source of truth
- do not treat fallback SVG backgrounds as the intended final visual output
- do use `deep-research` to validate the claim
- do use `image2` to create per-slide background images that match the argument of each slide
- before final rendering, confirm the casepack has `research-notes.md`, an external `research-cards.json`, and an `imageOverrides` entry for every planned slide
- if any of those are missing, stop and complete the research/visual preparation path instead of exporting a final PPTX

The built-in card synthesizer and SVG fallback visuals are acceptable only for scaffolding, smoke tests, or explicitly low-fidelity drafts.

## Best fit

- Deep-dive knowledge-talk decks
- Single-question presentation narratives
- Conclusion-first decks with strong speaker notes
- Users who want a complete `.pptx`, not just an outline

## Workflow

1. Normalize the request
2. Brainstorm the thesis, sections, and argument structure
3. In Codex sessions, validate the thesis with `$deep-research` and rewrite the outline from evidence
4. Build or revise same-language research cards
5. Prepare one slide-specific visual brief per slide
6. In Codex sessions, generate one `image2` background per slide and import it into the casepack
7. Map cards into the five slide types
8. Generate speaker notes and run QA checks
9. Render an editable `.pptx`

## Codex Session Mode

When used inside Codex, this skill is strongest as the last stage of a larger sequence:

1. brainstorm in the session
2. run `$deep-research`
3. evaluate the thesis accuracy, caveats, and corrections from research
4. revise the outline and `research-cards.json`
5. generate one slide background image per slide with built-in `image2`
6. place the results into a casepack
7. render the deck with this repository

Expected outputs from the Codex session before render:

- `research-notes.md`
- `research-cards.json`
- `visual-prep/<timestamp>/visual-manifest.json`
- `assets/slide-specific image files`

Do not stop at a generated deck if the deck was produced without the intended research or per-slide image pass. That counts as an incomplete test of the local skill, not a full run.

This repository does not directly self-invoke Codex-only session tools from the Node CLI. It consumes their outputs through files.

## Inputs

- `topic` required
- `audience` optional
- `stance` optional
- `targetLanguage` optional
- `targetPages` optional, clamped to `8-10`
- `sourceSeeds` optional public source records

## Outputs

- Editable `.pptx`
- Intermediate JSON artifacts for each pipeline stage
- QA report summarizing structural and note coverage checks

## Quality bar

- Must produce a real editable `.pptx`
- Must include speaker notes on every slide
- Must use only the approved slide types
- Must stay within the 8-10 slide budget for the default profile
- Must preserve same-language source policy
- For claim-heavy decks in Codex, must reflect the conclusions and caveats found in `deep-research`
- For final-fidelity Codex runs, should use one `image2` background per slide instead of fallback SVG visuals

## Extension points

- Swap the research provider for live retrieval
- Swap the image provider for external image generation
- Add new profiles after preserving the default `knowledge-talk` behavior
