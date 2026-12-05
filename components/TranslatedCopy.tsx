"use client";

import { useLanguage, type TranslationKey } from "@/components/LanguageProvider";

export default function TranslatedCopy({ translationKey }: { translationKey: TranslationKey }) {
  const { dictionary } = useLanguage();
  return <>{dictionary[translationKey]}</>;
}
