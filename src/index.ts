import { readFile } from "node:fs/promises";
import { basename, dirname, isAbsolute, resolve } from "node:path";
import { brainstormDeck } from "./pipeline/brainstorm";
import { normalizeRequest } from "./pipeline/intake";
import { attachSpeakerNotes } from "./pipeline/notes";
import { planDeck } from "./pipeline/planner";
import { runQA } from "./pipeline/qa";
import { renderDeck } from "./pipeline/render";
import { enrichVisuals } from "./pipeline/visuals";
import { loadExternalResearchCards, validateImageOverrides } from "./providers/contracts";
import { buildResearchCards } from "./providers/research";
import { ProviderReport, RawDeckRequest } from "./types";
import { ensureDir, writeJson, writeText } from "./utils/fs";

interface CliArgs {
  input: string;
  output: string;
  outputProvided: boolean;
}

function createRunFolderName(): string {
  const now = new Date();
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

function parseArgs(argv: string[]): CliArgs {
  const args: Partial<CliArgs> = {};
  let casepack: string | undefined;
  let outputProvided = false;

  for (let index = 0; index < argv.length; index += 1) {
    const current = argv[index];
    if (current === "--input") {
      args.input = argv[index + 1];
      index += 1;
    } else if (current === "--output") {
      args.output = argv[index + 1];
      outputProvided = true;
      index += 1;
    } else if (current === "--casepack") {
      casepack = argv[index + 1];
      index += 1;
    }
  }

  if (!args.input && !casepack) {
    throw new Error("Usage: npm run generate -- --input <path> --output <path>\n   or: npm run generate -- --casepack <dir> [--output <path>]");
  }

  const resolvedCasepack = casepack ? resolve(casepack) : undefined;
  const input = resolve(args.input ?? resolve(resolvedCasepack ?? ".", "input.json"));
  const output = resolve(
    args.output
      ?? resolve(resolvedCasepack ?? ".", "output", createRunFolderName(), "deck.pptx"),
  );

  return {
    input,
    output,
    outputProvided,
  };
}

function assertFinalFidelityReady(
  hasExternalResearch: boolean,
  slideIds: string[],
  imageOverrides: Record<string, string>,
): void {
  if (process.env.PPT_ALLOW_LOW_FIDELITY_DRAFT === "1") {
    return;
  }

  const missingImages = slideIds.filter((slideId) => !imageOverrides[slideId]);
  const errors: string[] = [];

  if (!hasExternalResearch) {
    errors.push("missing external researchCardsPath generated from deep-research notes");
  }
  if (missingImages.length > 0) {
    errors.push(`missing image2 imageOverrides for slides: ${missingImages.join(", ")}`);
  }
  if (errors.length > 0) {
    throw new Error([
      "Final-fidelity deck generation requires deep-research cards and one imported image2 asset per slide.",
      ...errors.map((error) => `- ${error}`),
      "Run: npm run prepare-visuals -- --casepack <casepack>",
      "Then generate/import image2 assets for every manifest item before rendering.",
      "For scaffold-only smoke tests, set PPT_ALLOW_LOW_FIDELITY_DRAFT=1.",
    ].join("\n"));
  }
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  const rawInput = JSON.parse(await readFile(args.input, "utf8")) as RawDeckRequest;
  const inputDir = dirname(args.input);
  const hydratedInput: RawDeckRequest = {
    ...rawInput,
    researchCardsPath: rawInput.researchCardsPath
      ? (isAbsolute(rawInput.researchCardsPath) ? rawInput.researchCardsPath : resolve(inputDir, rawInput.researchCardsPath))
      : undefined,
    imageOverrides: rawInput.imageOverrides
      ? Object.fromEntries(
          Object.entries(rawInput.imageOverrides).map(([slideId, assetPath]) => [
            slideId,
            isAbsolute(assetPath) ? assetPath : resolve(inputDir, assetPath),
          ]),
        )
      : undefined,
  };
  const normalized = normalizeRequest(hydratedInput);
  const finalOutput = args.outputProvided
    ? args.output
    : resolve(dirname(args.output), `${normalized.slug}-${basename(args.output)}`);
  const outputDir = dirname(finalOutput);
  const intermediateDir = resolve(outputDir, "intermediate");

  await ensureDir(intermediateDir);
  await validateImageOverrides(normalized);

  await writeJson(resolve(intermediateDir, "normalized-request.json"), normalized);

  const brainstorm = brainstormDeck(normalized);
  await writeJson(resolve(intermediateDir, "brainstorm.json"), brainstorm);

  const externalCards = await loadExternalResearchCards(normalized);
  const cards = externalCards ?? buildResearchCards(normalized, brainstorm);
  await writeJson(resolve(intermediateDir, "research-cards.json"), cards);

  const deckPlan = planDeck(normalized, brainstorm, cards);
  const visualized = enrichVisuals(deckPlan);
  const noted = attachSpeakerNotes(visualized);
  assertFinalFidelityReady(Boolean(externalCards), noted.slides.map((slide) => slide.slideId), normalized.imageOverrides);
  await writeJson(resolve(intermediateDir, "deck-plan.json"), noted);

  const qa = runQA(noted);
  await writeJson(resolve(intermediateDir, "qa-result.json"), qa);
  const providerReport: ProviderReport = {
    researchProvider: externalCards ? "external-file" : "built-in",
    imageProvider: Object.keys(normalized.imageOverrides).length === 0
      ? "svg-fallback"
      : Object.keys(normalized.imageOverrides).length === noted.slides.filter((slide) => Boolean(slide.imageOverride)).length
        ? "external-overrides"
        : "mixed",
    researchCardsPath: normalized.researchCardsPath,
    imageOverrideCount: Object.keys(normalized.imageOverrides).length,
  };
  await writeJson(resolve(intermediateDir, "provider-report.json"), providerReport);
  if (!qa.valid) {
    throw new Error(`Deck QA failed:\n- ${qa.errors.join("\n- ")}`);
  }

  await renderDeck(noted, finalOutput);
  await writeText(
    resolve(outputDir, "README.generated.txt"),
    `Generated ${noted.slides.length} slides for "${normalized.topic}".\nPPTX: ${finalOutput}\nQA warnings: ${qa.warnings.length}`,
  );

  console.log(`Generated editable deck: ${finalOutput}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
});
