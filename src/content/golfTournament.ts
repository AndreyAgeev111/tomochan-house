import type { Locale } from "../i18n/utils";

// Confirmed details from the owner's corrected January 2027 poster.
// The poster's event number is independent of the championship round number.
export const golfTournament2027 = {
  id: "golf-tournament-2027",
  title: "ともちゃん家 ゴルフコンペ 第5回",
  date: "2027年1月20日（水）",
  isoDate: "2027-01-20",
  location: "プレステージカントリークラブ",
  description:
    "2027年最初のゴルフコンペを開催します。プレイ終了後は、ともちゃん家で打ち上げ！参加のお申し込み・お問い合わせはInstagramのDM、またはお電話でどうぞ。",
  image: "/images/events/golf-tournament-2027-01.webp",
  imageWidth: 906,
  imageHeight: 1280,
  imageAlt:
    "ともちゃん家ゴルフコンペ第5回のポスター。2027年1月20日（水）、プレステージカントリークラブで開催。集合7時25分、スタート7時56分。",
  details: [
    {
      label: "会場",
      value: "プレステージカントリークラブ\n栃木県栃木市梓町455-1",
    },
    { label: "集合時間", value: "7時25分" },
    { label: "スタート時間", value: "7時56分（4組）" },
    { label: "プレイ料金", value: "10,900円" },
    { label: "会費", value: "8,000円（景品代・飲み放題・食事代込み）" },
    { label: "打ち上げ", value: "プレイ終了後、ともちゃん家で開催" },
    { label: "賞品", value: "1位・2位・3位・ブービー賞" },
    {
      label: "ルール・競技",
      value: "新ペリ・ドラコン・ニアピンあり。スタートのフェアウェイ外しは500円の罰金。",
    },
  ],
} as const;

const golfTournament2027En = {
  ...golfTournament2027,
  title: "Tomochan House Golf Tournament No. 5",
  date: "January 20, 2027 (Wednesday)",
  location: "Prestige Country Club",
  description:
    "Join our first golf tournament of 2027, then celebrate with us at Tomochan House after the round! To sign up or ask a question, send us a DM on Instagram or give us a call.",
  imageAlt:
    "Poster for Tomochan House Golf Tournament No. 5: January 20, 2027 at Prestige Country Club. Meet at 7:25; tee-off at 7:56.",
  details: [
    {
      label: "Venue",
      value: "Prestige Country Club\n455-1 Azusamachi, Tochigi, Tochigi Prefecture",
    },
    { label: "Meeting time", value: "7:25" },
    { label: "Tee-off", value: "7:56 (4 groups)" },
    { label: "Green fee", value: "¥10,900" },
    { label: "Participation fee", value: "¥8,000 (includes prizes, food and all-you-can-drink)" },
    { label: "After-party", value: "At Tomochan House after the round" },
    { label: "Prizes", value: "1st, 2nd, 3rd and second-to-last place" },
    {
      label: "Format & contests",
      value:
        "Shin-Peoria handicap format, longest drive and nearest-to-the-pin contests. A missed fairway on the opening tee shot incurs a ¥500 penalty.",
    },
  ],
};

export function getGolfTournament(locale: Locale) {
  return locale === "en" ? golfTournament2027En : golfTournament2027;
}
