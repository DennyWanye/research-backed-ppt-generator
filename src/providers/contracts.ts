import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import { resolve } from "node:path";
import { NormalizedDeckRequest, ResearchCard } from "../types";

function isResearchCard(candidate: unknown): candidate is ResearchCard {
  if (!candidate || typeof candidate !== "object") {
    return false;
  }

  const value = candidate as Record<string, unknown>;
  return (
    typeof value.cardId === "string" &&
    typeof value.sectionId === "string" &&
    typeof value.sectionTitle === "string" &&
    typeof value.pageGoal === "string" &&
    typeof value.coreClaim === "string" &&
    Array.isArray(value.bodyPoints) &&
    typeof value.evidence === "string" &&
    typeof value.visualIntent === "string" &&
    typeof value.speakerAngle === "string" &&
    Array.isArray(value.sources)
  );
}

export async function loadExternalResearchCards(request: NormalizedDeckRequest): Promise<ResearchCard[] | null> {
  if (!request.researchCardsPath) {
    return null;
  }

  const path = resolve(request.researchCardsPath);
  await access(path, constants.R_OK);
  const raw = JSON.parse(await readFile(path, "utf8")) as unknown;

  if (!Array.isArray(raw) || raw.length === 0 || !raw.every(isResearchCard)) {
    throw new Error(`Invalid external research card file: ${path}`);
  }

  return raw;
}

export async function validateImageOverrides(request: NormalizedDeckRequest): Promise<Record<string, string>> {
  const entries = Object.entries(request.imageOverrides);
  for (const [slideId, assetPath] of entries) {
    const resolved = resolve(assetPath);
    await access(resolved, constants.R_OK);
    request.imageOverrides[slideId] = resolved;
  }

  return request.imageOverrides;
}
