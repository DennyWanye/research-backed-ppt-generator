import { readFile } from "node:fs/promises";
import { dirname, isAbsolute, resolve } from "node:path";
import { brainstormDeck } from "./pipeline/brainstorm";
import { normalizeRequest } from "./pipeline/intake";
import { planDeck } from "./pipeline/planner";
import { enrichVisuals } from "./pipeline/visuals";
import { loadExternalResearchCards, validateImageOverrides } from "./providers/contracts";
import { buildResearchCards } from "./providers/research";
import { RawDeckRequest } from "./types";
import { ensureDir, writeJson, writeText } from "./utils/fs";

interface Args {
  casepack: string;
}

interface VisualManifestItem {
  slideId: string;
  slideType: string;
  title: string;
  purpose: string;
  composition: string;
  prompt: string;
  suggestedAssetName: string;
  suggestedAssetPath: string;
  importCommand: string;
}

function createRunFolderName(): string {
  const now = new Date();
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

function parseArgs(argv: string[]): Args {
  let casepack: string | undefined;

  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === "--casepack") {
      casepack = argv[index + 1];
      index += 1;
    }
  }

  if (!casepack) {
    throw new Error("Usage: npm run prepare-visuals -- --casepack <dir>");
  }

  return { casepack: resolve(casepack) };
}

function assetNameForSlide(slideId: string, slideType: string): string {
  return `${slideId}-${slideType}-image2.png`;
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  const inputPath = resolve(args.casepack, "input.json");
  const rawInput = JSON.parse(await readFile(inputPath, "utf8")) as RawDeckRequest;
  const inputDir = dirname(inputPath);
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
  await validateImageOverrides(normalized);

  const brainstorm = brainstormDeck(normalized);
  const externalCards = await loadExternalResearchCards(normalized);
  const cards = externalCards ?? buildResearchCards(normalized, brainstorm);
  const deckPlan = enrichVisuals(planDeck(normalized, brainstorm, cards));

  const runDir = resolve(args.casepack, "visual-prep", createRunFolderName());
  await ensureDir(runDir);

  const manifest: VisualManifestItem[] = deckPlan.slides.map((slide) => {
    const suggestedAssetName = assetNameForSlide(slide.slideId, slide.type);
    const suggestedAssetPath = `assets/${suggestedAssetName}`;

    return {
      slideId: slide.slideId,
      slideType: slide.type,
      title: slide.title,
      purpose: slide.visualBrief.purpose,
      composition: slide.visualBrief.composition,
      prompt: slide.visualBrief.imagePrompt,
      suggestedAssetName,
      suggestedAssetPath,
      importCommand: `npm run import-image -- --casepack ${args.casepack} --slide ${slide.slideId} --generated-dir "\${CODEX_HOME:-$HOME/.codex}/generated_images/<id>" --asset-name ${suggestedAssetName}`,
    };
  });

  await writeJson(resolve(runDir, "visual-manifest.json"), manifest);
  await writeJson(resolve(runDir, "deck-plan.json"), deckPlan);
  await writeText(
    resolve(runDir, "README.txt"),
    [
      `Prepared ${manifest.length} slide visuals for "${normalized.topic}".`,
      "",
      "Next steps:",
      "1. Use the prompt from visual-manifest.json to generate each slide background with image2.",
      "2. Run the listed import-image command for the matching slide.",
      "3. Render the deck with: npm run generate -- --casepack <casepack>",
    ].join("\n"),
  );

  console.log(`Prepared visual manifest: ${resolve(runDir, "visual-manifest.json")}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
});
