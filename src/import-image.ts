import { copyFile, readFile } from "node:fs/promises";
import { basename, extname, isAbsolute, resolve } from "node:path";
import { readdirSync, statSync } from "node:fs";
import { ensureDir, writeJson } from "./utils/fs";

interface ImportArgs {
  casepack: string;
  slide: string;
  source?: string;
  generatedDir?: string;
  assetName?: string;
}

function parseArgs(argv: string[]): ImportArgs {
  const args: Partial<ImportArgs> = {};

  for (let index = 0; index < argv.length; index += 1) {
    const current = argv[index];
    const next = argv[index + 1];
    if (current === "--casepack") {
      args.casepack = next;
      index += 1;
    } else if (current === "--slide") {
      args.slide = next;
      index += 1;
    } else if (current === "--source") {
      args.source = next;
      index += 1;
    } else if (current === "--generated-dir") {
      args.generatedDir = next;
      index += 1;
    } else if (current === "--asset-name") {
      args.assetName = next;
      index += 1;
    }
  }

  if (!args.casepack || !args.slide || (!args.source && !args.generatedDir)) {
    throw new Error(
      "Usage: npm run import-image -- --casepack <dir> --slide <s01> (--source <file> | --generated-dir <dir>) [--asset-name <name>]",
    );
  }

  return {
    casepack: resolve(args.casepack),
    slide: args.slide,
    source: args.source ? resolve(args.source) : undefined,
    generatedDir: args.generatedDir ? resolve(args.generatedDir) : undefined,
    assetName: args.assetName,
  };
}

function pickLatestImage(directory: string): string {
  const candidates = readdirSync(directory)
    .filter((entry) => [".png", ".jpg", ".jpeg", ".webp", ".svg"].includes(extname(entry).toLowerCase()))
    .map((entry) => {
      const path = resolve(directory, entry);
      return { path, mtime: statSync(path).mtimeMs };
    })
    .sort((left, right) => right.mtime - left.mtime);

  if (candidates.length === 0) {
    throw new Error(`No image files found in ${directory}`);
  }

  return candidates[0].path;
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  const source = args.source ?? pickLatestImage(args.generatedDir!);
  const inputPath = resolve(args.casepack, "input.json");
  const input = JSON.parse(await readFile(inputPath, "utf8")) as {
    imageOverrides?: Record<string, string>;
  };

  const ext = extname(source).toLowerCase();
  const fallbackName = `${args.slide}-${basename(source, ext)}${ext}`;
  const assetName = args.assetName ?? fallbackName;
  const targetDir = resolve(args.casepack, "assets");
  const targetPath = resolve(targetDir, assetName);

  await ensureDir(targetDir);
  await copyFile(source, targetPath);

  input.imageOverrides = input.imageOverrides ?? {};
  input.imageOverrides[args.slide] = isAbsolute(targetPath) ? `assets/${assetName}` : targetPath;

  await writeJson(inputPath, input);

  console.log(`Imported image for ${args.slide}: ${targetPath}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
});
