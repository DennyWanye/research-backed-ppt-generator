# Casepack Workflow

A casepack is a self-contained folder for one topic deck.

Recommended structure:

```text
cases/<topic-slug>/
├── input.json
├── research-cards.json
├── assets/
└── output/
```

Recommended usage:

```bash
npm run generate -- --casepack cases/<topic-slug>
```

Conventions:

- `input.json` is the primary request file
- `research-cards.json` can be referenced via `researchCardsPath`
- `assets/` holds optional slide image overrides
- `output/` stores the deck and intermediate artifacts

This keeps a topic deck reproducible, shareable, and easy to review in Git.
