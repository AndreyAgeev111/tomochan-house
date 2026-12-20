import { createContext, useContext } from "react";
import { localePath, type Locale } from "../../../i18n/utils";
import type { Forecast } from "../../../utils/golfChampionshipUtils";

export const GolfLocaleContext = createContext<Locale>("ja");

const ENGLISH_COURSE_NAMES: Record<string, string> = {
  浦和ゴルフ倶楽部: "Urawa Golf Club",
  大宮国際カントリークラブ: "Omiya International Country Club",
  ゴールド佐野カントリークラブ: "Gold Sano Country Club",
};

const ENGLISH_FORECAST_STATUSES: Record<Forecast["status"], string> = {
  優勝争い: "In the title race",
  十分逆転可能: "A comeback is well within reach",
  逆転には好成績が必要: "Strong results are needed for a comeback",
  厳しい状況: "A difficult position",
};

export function useGolfLocale() {
  const locale = useContext(GolfLocaleContext);
  return {
    locale,
    t: (japanese: string, english: string) => (locale === "en" ? english : japanese),
    href: (path: string) => localePath(path, locale),
    rank: (value: number | null) => (locale === "en" ? `No. ${value}` : `${value}位`),
    round: (value: number) => (locale === "en" ? `Round ${value}` : `第${value}戦`),
    course: (name: string) => (locale === "en" ? (ENGLISH_COURSE_NAMES[name] ?? name) : name),
    forecastStatus: (status: Forecast["status"]) =>
      locale === "en" ? ENGLISH_FORECAST_STATUSES[status] : status,
  };
}
