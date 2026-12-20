import type { Locale } from "../i18n/utils";

export type SeasonalAnnouncement = {
  id: string;
  theme: "golf" | "anniversary" | "party";
  label: string;
  title: string;
  description: string;
  date: string | null;
  poster: { src: string; width: number; height: number; alt: string } | null;
  details: { label: string; value: string }[];
};

// Confirmed details are transcribed from the owner's original posters.
// The January golf announcement has its own shared content in golfTournament.ts.
// A null date is an announcement in preparation, not a booking.
export const seasonalAnnouncements: SeasonalAnnouncement[] = [
  {
    id: "shop-anniversary",
    theme: "anniversary",
    label: "ANNIVERSARY",
    title: "2周年記念イベント",
    description:
      "いつも支えてくださる皆さまのおかげで、ともちゃん家は2周年を迎えます。日頃の感謝を込めて、3日間の記念イベントを開催します。ぜひ一緒にお祝いしましょう！",
    date: "2026年12月11日（金）〜13日（日）",
    poster: {
      src: "/images/events/anniversary-2026.webp",
      width: 1170,
      height: 1280,
      alt: "ともちゃん家2周年記念イベントのポスター。12月11日・12日・13日開催、期間中はお通しがいつもより豪華になります。",
    },
    details: [
      {
        label: "特別なお通し",
        value: "期間中は、お通しをいつもより豪華にご用意します。",
      },
    ],
  },
  {
    id: "year-end-party",
    theme: "party",
    label: "YEAR-END PARTY",
    title: "忘年会のご予約受付中",
    description:
      "一年の締めくくりに、ともちゃん家で忘年会はいかがですか？皆さまで楽しいひとときをお過ごしください。",
    date: "ご予約受付中",
    poster: {
      src: "/images/events/year-end-party-2026.webp",
      width: 1170,
      height: 1280,
      alt: "ともちゃん家の忘年会ご予約受付中のポスター。飲み放題・お食事など、ご希望に合わせて相談可能。ご予約・ご相談はDMまたは電話で。",
    },
    details: [
      {
        label: "飲み放題・お食事",
        value: "ご希望に合わせてご相談に応じます。",
      },
    ],
  },
];

const seasonalAnnouncementsEn: SeasonalAnnouncement[] = [
  {
    ...seasonalAnnouncements[0],
    title: "Our 2nd anniversary celebration",
    description:
      "Thanks to everyone who has supported us, Tomochan House is turning two! To show our appreciation, we are celebrating for three days. Come and celebrate with us!",
    date: "December 11–13, 2026 (Friday–Sunday)",
    poster: seasonalAnnouncements[0].poster && {
      ...seasonalAnnouncements[0].poster,
      alt: "Tomochan House 2nd anniversary poster. December 11, 12 and 13, with extra-special otoshi appetizers throughout the event.",
    },
    details: [
      {
        label: "A special welcome appetizer",
        value: "We will be serving extra-special otoshi appetizers throughout the celebration.",
      },
    ],
  },
  {
    ...seasonalAnnouncements[1],
    title: "Book your year-end party",
    description:
      "Celebrate the end of the year at Tomochan House. Gather your friends and enjoy a relaxed evening together.",
    date: "Now taking bookings",
    poster: seasonalAnnouncements[1].poster && {
      ...seasonalAnnouncements[1].poster,
      alt: "Tomochan House year-end party booking poster. Food and all-you-can-drink arrangements can be discussed. Book or inquire by Instagram DM or phone.",
    },
    details: [
      {
        label: "Food & all-you-can-drink",
        value: "We can discuss arrangements to suit your group.",
      },
    ],
  },
];

export function getSeasonalAnnouncements(locale: Locale): SeasonalAnnouncement[] {
  return locale === "en" ? seasonalAnnouncementsEn : seasonalAnnouncements;
}
