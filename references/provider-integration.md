# Provider Integration

This repository is designed so external workflows can hand richer material to the generator without replacing the renderer.

Important boundary:

- The GitHub repository itself is a renderer/orchestration layer.
- It does not directly self-invoke Codex-only skills such as `$deep-research` or the built-in `image2` generation tool from inside the Node CLI.
- In Codex, the intended workflow is: run research and image generation first, then hand the outputs to this repository through files.

## Research handoff

The cleanest integration seam is the `ResearchCard[]` boundary.

Recommended flow:

1. Run your research workflow, such as `$deep-research`.
2. Convert its findings into a JSON array shaped like [examples/provider-research-cards.json](../examples/provider-research-cards.json).
3. Pass that file through `researchCardsPath` in the deck request.

If `researchCardsPath` is present, the generator skips its built-in research synthesizer and uses your external cards.

## Image handoff

Each slide can accept an external asset path through `imageOverrides`.

Example:

```json
{
  "imageOverrides": {
    "s01": "examples/assets/hero-override.svg",
    "s04": "output/generated/slide-04.png"
  }
}
```

If a slide has no override, the built-in premium SVG fallback remains active.

## Why file-based handoff

- Works in local shells and CI
- Avoids hard-coding one model provider
- Keeps the generator publishable as a generic GitHub skill
- Makes provider provenance auditable through `output/intermediate/provider-report.json`
