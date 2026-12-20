import type { Locale } from "../i18n/utils";
import { siteContent } from "./siteContent";
import { siteContentEn } from "./siteContent.en";

export function getSiteContent(locale: Locale) {
  return locale === "en" ? siteContentEn : siteContent;
}

export type LocalizedSiteContent = ReturnType<typeof getSiteContent>;
