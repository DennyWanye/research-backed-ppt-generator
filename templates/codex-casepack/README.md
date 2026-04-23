# Codex Casepack Template

Use this template when you want to create a topic deck inside Codex with:

- brainstorming
- `$deep-research`
- built-in `image2`
- final PPT rendering through this repo

Recommended sequence:

1. clarify topic, audience, and initial thesis
2. run `$deep-research` to validate or correct the thesis
3. rewrite the outline into `research-cards.json`
4. run `npm run prepare-visuals -- --casepack cases/<topic-slug>`
5. use the generated prompts to create one `image2` background per slide
6. import those images into `assets/`
7. render the deck

Suggested structure:

```text
cases/<topic-slug>/
├── README.md
├── input.json
├── research-notes.md
├── research-cards.json
├── assets/
└── output/
```

Render command:

```bash
npm run generate -- --casepack cases/<topic-slug>
```
