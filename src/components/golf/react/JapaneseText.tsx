import { useGolfLocale } from "./GolfLocale";

type Props = {
  en?: string;
  phrases: string[];
};

export default function JapaneseText({ phrases, en }: Props) {
  const { locale } = useGolfLocale();
  if (locale === "en" && en) return <>{en}</>;
  return (
    <>
      {phrases.map((phrase, index) => (
        <span className="japanese-phrase" key={index}>
          {phrase}
        </span>
      ))}
    </>
  );
}
