export type Locale = "ja" | "en";

export function getLocale(pathname: string): Locale {
  return /^\/en(?:\/|$)/.test(pathname) ? "en" : "ja";
}

export function stripLocale(path: string): string {
  const unprefixed = path.replace(/^\/en(?=\/|[?#]|$)/, "");
  return unprefixed.startsWith("/") ? unprefixed : `/${unprefixed}`;
}

/** Keep shared route names, query strings, and section IDs in both languages. */
export function localePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const unprefixed = stripLocale(path);
  return locale === "en" ? `/en${unprefixed.startsWith("/") ? "" : "/"}${unprefixed}` : unprefixed;
}
