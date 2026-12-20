import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, unlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { validateBuildAssets } from "../scripts/check-build.mjs";

const routes = [
  "index.html",
  "en/index.html",
  "golf-results/index.html",
  "en/golf-results/index.html",
  "golf-results/2027/index.html",
  "en/golf-results/2027/index.html",
  "golf-rules/index.html",
  "en/golf-rules/index.html",
];

async function fixture(t, base = "/") {
  const directory = await mkdtemp(path.join(os.tmpdir(), "tomochan-build-assets-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(path.join(directory, "_astro"), { recursive: true });
  await writeFile(path.join(directory, "_astro/global.css"), ".izakaya-site{color:#5d4a42}");
  const html = `<html><head><link rel="stylesheet" href="${base}_astro/global.css"></head><body>Hello</body></html>`;
  for (const route of routes) {
    await mkdir(path.dirname(path.join(directory, route)), { recursive: true });
    await writeFile(path.join(directory, route), html);
  }
  return directory;
}

test("valid generated pages pass with local stylesheet assets", async (t) => {
  const directory = await fixture(t);
  assert.deepEqual(await validateBuildAssets(directory), { pages: 8, stylesheets: 1 });
});

test("missing English CSS links fail even when Astro's hydration style is present", async (t) => {
  const directory = await fixture(t);
  for (const route of routes.filter((route) => route.startsWith("en/"))) {
    await writeFile(
      path.join(directory, route),
      "<html><head><style>astro-island{display:contents}</style></head><body>Hello</body></html>"
    );
  }
  await assert.rejects(validateBuildAssets(directory), (error) => {
    for (const route of routes.filter((route) => route.startsWith("en/"))) {
      assert.ok(error.message.includes(`${route}: no linked local stylesheets`));
    }
    return true;
  });
});

test("stylesheet links must point to existing, nonempty files", async (t) => {
  const directory = await fixture(t);
  await unlink(path.join(directory, "_astro/global.css"));
  await assert.rejects(validateBuildAssets(directory), /stylesheet .* does not exist/);
  await writeFile(path.join(directory, "_astro/global.css"), "");
  await assert.rejects(validateBuildAssets(directory), /stylesheet .* is empty or not a file/);
});

test("paired languages must include the same stylesheet coverage", async (t) => {
  const directory = await fixture(t);
  await writeFile(path.join(directory, "_astro/extra.css"), "h1{color:red}");
  await writeFile(
    path.join(directory, "en/golf-rules/index.html"),
    '<link rel="stylesheet" href="/_astro/global.css"><link rel="stylesheet" href="/_astro/extra.css">'
  );
  await assert.rejects(
    validateBuildAssets(directory),
    /en\/golf-rules\/index.html: stylesheet coverage differs from golf-rules\/index.html/
  );
});

test("missing expected language routes fail validation", async (t) => {
  const directory = await fixture(t);
  await unlink(path.join(directory, "en/index.html"));
  await assert.rejects(validateBuildAssets(directory), /en\/index.html: expected page is missing/);
});

test("GitHub Pages base paths resolve inside the build directory", async (t) => {
  const directory = await fixture(t, "/tomochan-house/");
  assert.deepEqual(await validateBuildAssets(directory, { base: "/tomochan-house" }), {
    pages: 8,
    stylesheets: 1,
  });
  await assert.rejects(validateBuildAssets(directory), /stylesheet .* does not exist/);
});
