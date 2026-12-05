"use client";

import SectionHeading from "@/components/SectionHeading";
import InquiryForm from "@/components/InquiryForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { dictionary } = useLanguage();
  return (
    <div className="container-page py-16 lg:py-24">
      <SectionHeading
        eyebrow=""
        title=""
        intro=""
        eyebrowKey="contactEyebrow"
        titleKey="contactTitle"
        introKey="contactIntro"
      />
      <div className="mt-14 max-w-3xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-moss/15 py-5">
          <div>
            <p className="text-sm font-medium text-ink">{dictionary.quickReply}</p>
            <p className="mt-1 text-sm text-ink/60">{dictionary.whatsappDescription}</p>
          </div>
          <a
            href="https://wa.me/918830539463"
            target="_blank"
            rel="noreferrer"
            className="rounded-sm bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1da851]"
          >
            {dictionary.chatOnWhatsApp}
          </a>
        </div>
        <InquiryForm />
      </div>
    </div>
  );
}
