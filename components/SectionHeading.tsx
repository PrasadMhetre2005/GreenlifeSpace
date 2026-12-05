"use client";

import { useLanguage, type TranslationKey } from "@/components/LanguageProvider";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  eyebrowKey,
  titleKey,
  introKey,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
  eyebrowKey?: TranslationKey;
  titleKey?: TranslationKey;
  introKey?: TranslationKey;
}) {
  const { dictionary } = useLanguage();
  return (
    <div className="max-w-2xl">
      <p className={`specimen-tag ${light ? "text-sage" : ""}`}>{eyebrowKey ? dictionary[eyebrowKey] : eyebrow}</p>
      <h2
        className={`mt-3 font-serif text-3xl sm:text-4xl ${light ? "text-greige" : "text-ink"}`}
      >
        {titleKey ? dictionary[titleKey] : title}
      </h2>
      {(intro || introKey) && (
        <p
          className={`mt-4 max-w-prose text-[15px] leading-relaxed ${light ? "text-greige/75" : "text-ink/70"}`}
        >
          {introKey ? dictionary[introKey] : intro}
        </p>
      )}
    </div>
  );
}
