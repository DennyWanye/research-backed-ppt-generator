# Codex-Assisted Workflow

This repository works best in Codex when you treat it as the final rendering layer.

The intended sequence is:

1. `头脑风暴`
   Clarify the topic, audience, stance, and desired deck style.

2. `$deep-research`
   Run deep research in the Codex session to answer:
   - is the thesis actually correct
   - where does it hold
   - where does it break
   - what wording must be softened, narrowed, or corrected

   Save the findings as:
   - `research-notes.md`
   - `research-cards.json`

   Important:
   - do not merely collect sources
   - rewrite the deck outline from the findings before rendering
   - if the research weakens the original stance, the deck should reflect that

3. `image2`
   Use Codex built-in image generation to create one background image per slide.
   Save the selected assets into the casepack `assets/` folder.

   Image prompts should be written from the slide argument, not from the deck title alone.
   Each image should support that page's meaning, for example:
   - principle slide -> abstract command / coordination metaphor
   - training slide -> decomposition / repetition / calibration
   - execution slide -> flow / automaticity / high-focus action

   First prepare the per-slide prompts:

   ```bash
   npm run prepare-visuals -- --casepack cases/<topic-slug>
   ```

   This writes a `visual-prep/<timestamp>/visual-manifest.json` file containing:
   - one prompt per slide
   - suggested asset filenames
   - ready-to-run `import-image` commands

   Helper command:

   ```bash
   npm run import-image -- --casepack cases/<topic-slug> --slide s01 --generated-dir "${CODEX_HOME:-$HOME/.codex}/generated_images/<id>"
   ```

4. `casepack assembly`
   Create or fill:
   - `input.json`
   - `research-notes.md`
   - `research-cards.json`
   - `assets/*`

5. `deck rendering`
   Run:

   ```bash
   npm run generate -- --casepack cases/<topic-slug>
   ```

## Boundary

- Codex session:
  - brainstorming
  - deep research
  - thesis validation and correction
  - outline revision
  - image generation
  - topic-specific judgment

- Repository:
  - validates the casepack
  - plans slides
  - injects notes
  - renders the editable `.pptx`
  - runs QA

## Why this split exists

`$deep-research` and `image2` are Codex-session capabilities, not generic Node.js runtime dependencies. Keeping them outside the CLI preserves this repo as a portable GitHub skill while still allowing a stronger workflow in Codex.

## Test intent

If a user says the deck is "just for testing", interpret that as:

- the deck is an acceptance test for the local skill
- the real deliverable is the improved workflow
- the run is only complete if the deck was produced after research validation and slide-specific image generation
