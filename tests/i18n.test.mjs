import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("../src/i18n/utils.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const context = vm.createContext({ exports: {} });
vm.runInContext(outputText, context);
const { getLocale, localePath, stripLocale } = context.exports;

test("locale detection requires the English route segment", () => {
  for (const path of ["/en", "/en/", "/en/golf-results/2027/"]) {
    assert.equal(getLocale(path), "en");
  }
  for (const path of ["/", "/golf-rules/", "/english/", "/enjoy/", "/golf-results/en/"]) {
    assert.equal(getLocale(path), "ja");
  }
});

test("every page switches languages without losing its query or section", () => {
  for (const page of ["/", "/golf-results/", "/golf-results/2027/", "/golf-rules/"]) {
    const path = `${page}?source=menu#leaderboard-title`;
    const englishPath = `/en${path}`;
    assert.equal(localePath(path, "en"), englishPath);
    assert.equal(localePath(englishPath, "en"), englishPath);
    assert.equal(localePath(englishPath, "ja"), path);
    assert.equal(stripLocale(englishPath), path);
  }
  assert.equal(localePath("/en", "ja"), "/");
  assert.equal(localePath("/en?source=menu#home", "ja"), "/?source=menu#home");
});

test("external links and section anchors stay intact", () => {
  for (const path of [
    "https://instagram.com/tomochan_house",
    "//maps.google.com",
    "tel:090-7422-1877",
    "#menu",
  ]) {
    assert.equal(localePath(path, "en"), path);
    assert.equal(localePath(path, "ja"), path);
  }
  assert.equal(localePath("/english/", "en"), "/en/english/");
});
