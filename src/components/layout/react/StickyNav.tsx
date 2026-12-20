import { useEffect, useState } from "react";
import { getLocale, localePath, stripLocale, type Locale } from "../../../i18n/utils";

export default function StickyNav({
  pathname = "/",
  locale = getLocale(pathname),
}: {
  pathname?: string;
  locale?: Locale;
}) {
  const isEnglish = locale === "en";
  const route = stripLocale(pathname);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
    };

    check();
    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);

  const isHome = route === "/";
  const isGolfResults = route.startsWith("/golf-results");
  const isUpcomingSeason = route.startsWith("/golf-results/2027");
  const isGolf = isGolfResults || route.startsWith("/golf-rules");
  const golfHref = (hash: string) =>
    isGolfResults ? hash : localePath(`/golf-results/${hash}`, locale);
  const homeHref = (hash: string) => (isHome ? hash : localePath(`/${hash}`, locale));

  // Golf page: only page-relevant actions.
  const quickLinks = isUpcomingSeason
    ? [
        { label: isEnglish ? "Home" : "ホーム", href: localePath("/", locale), icon: "🏮" },
        {
          label: isEnglish ? "2026 season" : "2026シーズン",
          href: localePath("/golf-results/", locale),
          icon: "🏆",
        },
        {
          label: isEnglish ? "Rules" : "ルール",
          href: localePath("/golf-rules/", locale),
          icon: "⛳",
        },
      ]
    : isGolf
      ? [
          {
            label: isEnglish ? "Home" : "ホーム",
            href: localePath("/", locale),
            icon: "🏮",
          },
          {
            label: isEnglish ? "Standings" : "ランキング",
            href: golfHref("#leaderboard-title"),
            icon: "🏆",
          },
          {
            label: isEnglish ? "Trends" : "推移",
            href: golfHref("#analytics-title"),
            icon: "📈",
          },
        ]
      : [
          {
            label: isEnglish ? "Home" : "ホーム",
            href: homeHref("#home"),
            icon: "🏮",
          },
          {
            label: isEnglish ? "Menu" : "メニュー",
            href: homeHref("#menu"),
            icon: "🍽️",
          },
          {
            label: isEnglish ? "Calendar" : "営業カレンダー",
            href: homeHref("#events"),
            icon: "📅",
          },
          {
            label: isEnglish ? "Golf" : "ゴルフ結果",
            href: localePath("/golf-results/", locale),
            icon: "⛳",
          },
          {
            label: isEnglish ? "Contact" : "お問い合わせ",
            href: homeHref("#contact"),
            icon: "📱",
          },
        ];

  if (isMobile) {
    return (
      <nav
        className="fixed inset-x-0 bottom-0 z-30 w-full border-t border-warm-200 bg-white/95 shadow-lg backdrop-blur-sm"
        aria-label={isEnglish ? "Quick navigation" : "クイックナビゲーション"}
        data-quick-nav
        style={{
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className={`mx-auto grid w-full ${isGolf ? "max-w-sm grid-cols-3" : "grid-cols-5"}`}>
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex min-h-[62px] min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-center text-[0.7rem] font-bold leading-tight text-warm-700 hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
              title={link.label}
            >
              <span className="text-xl" style={{ fontSize: "1.25rem" }} aria-hidden="true">
                {link.icon}
              </span>
              <span className="block max-w-full truncate" style={{ fontSize: "0.7rem" }}>
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav
      className="sticky-nav"
      aria-label={isEnglish ? "Quick navigation" : "クイックナビゲーション"}
      data-quick-nav
    >
      {quickLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="btn-icon bg-white shadow-soft hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          title={link.label}
        >
          <span className="text-xl" style={{ fontSize: "1.25rem" }} aria-hidden="true">
            {link.icon}
          </span>
          <span className="sr-only">{link.label}</span>
        </a>
      ))}
    </nav>
  );
}
