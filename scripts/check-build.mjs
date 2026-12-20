import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const pagePairs = [
  ["index.html", "en/index.html"],
  ["golf-results/index.html", "en/golf-results/index.html"],
  ["golf-results/2027/index.html", "en/golf-results/2027/index.html"],
  ["golf-rules/index.html", "en/golf-rules/index.html"],
];

function normalizeBase(base) {
  const segments = base.split("/").filter(Boolean);
  return segments.length ? `/${segments.join("/")}/` : "/";
}

function stylesheetLinks(html) {
  const links = [];
  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const attributes = new Map();
    for (const attribute of match[0].matchAll(
      /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
    )) {
      attributes.set(
        attribute[1].toLowerCase(),
        attribute[2] ?? attribute[3] ?? attribute[4] ?? ""
      );
    }
    if (attributes.get("rel")?.toLowerCase().split(/\s+/).includes("stylesheet")) {
      const href = attributes.get("href");
      if (href) links.push(href.replaceAll("&amp;", "&"));
    }
  }
  return [...new Set(links)].sort();
}

async function htmlFiles(directory, relative = "") {
  const entries = await readdir(path.join(directory, relative), { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(directory, name)));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(name);
  }
  return files.sort();
}

/** Validate emitted pages, rather than the development server's injected styles. */
export async function validateBuildAssets(distRoot = "dist", { base = "/" } = {}) {
  const directory = path.resolve(distRoot);
  const basePath = normalizeBase(base);
  const files = await htmlFiles(directory);
  const errors = [];
  const stylesByPage = new Map();
  const checkedAssets = new Map();

  for (const expected of pagePairs.flat()) {
    if (!files.includes(expected)) errors.push(`${expected}: expected page is missing`);
  }

  for (const file of files) {
    const html = await readFile(path.join(directory, file), "utf8");
    const stylesheets = stylesheetLinks(html);
    stylesByPage.set(file, stylesheets);
    let localStylesheets = 0;

    for (const href of stylesheets) {
      let url;
      try {
        url = new URL(href, `https://build.invalid${basePath}${file}`);
      } catch {
        errors.push(`${file}: invalid stylesheet URL ${href}`);
        continue;
      }
      if (url.origin !== "https://build.invalid") continue;
      localStylesheets += 1;

      let pathname;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        errors.push(`${file}: invalid stylesheet URL encoding ${href}`);
        continue;
      }
      if (!pathname.startsWith(basePath)) {
        errors.push(`${file}: stylesheet URL ${href} is outside the configured base ${basePath}`);
        continue;
      }
      const assetPath = path.resolve(directory, pathname.slice(basePath.length));
      if (!assetPath.startsWith(`${directory}${path.sep}`)) {
        errors.push(`${file}: stylesheet URL ${href} is outside the build directory`);
        continue;
      }
      if (!checkedAssets.has(assetPath)) {
        try {
          const info = await stat(assetPath);
          checkedAssets.set(
            assetPath,
            info.isFile() && info.size > 0 ? null : "is empty or not a file"
          );
        } catch {
          checkedAssets.set(assetPath, "does not exist");
        }
      }
      const failure = checkedAssets.get(assetPath);
      if (failure) errors.push(`${file}: stylesheet ${href} ${failure}`);
    }

    if (localStylesheets === 0) errors.push(`${file}: no linked local stylesheets`);
  }

  for (const [japanese, english] of pagePairs) {
    if (!stylesByPage.has(japanese) || !stylesByPage.has(english)) continue;
    if (JSON.stringify(stylesByPage.get(japanese)) !== JSON.stringify(stylesByPage.get(english))) {
      errors.push(`${english}: stylesheet coverage differs from ${japanese}`);
    }
  }

  if (errors.length) throw new Error(`Build asset validation failed:\n- ${errors.join("\n- ")}`);
  return { pages: files.length, stylesheets: checkedAssets.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    const baseIndex = args.indexOf("--base");
    const base = baseIndex === -1 ? "/" : args.splice(baseIndex, 2)[1];
    if (base === undefined || args.length > 1 || args.some((arg) => arg.startsWith("--"))) {
      throw new Error("Usage: node scripts/check-build.mjs [dist-directory] [--base /base-path/]");
    }
    const result = await validateBuildAssets(args[0] ?? "dist", { base });
    process.stdout.write(
      `Build assets verified: ${result.pages} pages, ${result.stylesheets} local stylesheets.\n`
    );
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
