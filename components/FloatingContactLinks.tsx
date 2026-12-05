"use client";

import { useLanguage } from "@/components/LanguageProvider";

const instagramUrl = "https://www.instagram.com/greenlifespaces/";
const whatsappUrl = "https://wa.me/918830539463";

export default function FloatingContactLinks() {
  const { dictionary } = useLanguage();

  return (
    <aside className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={dictionary.instagram}
        title={dictionary.instagram}
        className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#833ab4] via-[#e1306c] to-[#f77737] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" className="fill-current stroke-none" />
        </svg>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={dictionary.whatsapp}
        title={dictionary.whatsapp}
        className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.2 8.1c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.5.7c-.2.2-.2.4 0 .6.4.7 1.1 1.3 1.8 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4 0 .3-.2 1.1-.7 1.4-.5.4-1.1.6-1.8.4-.8-.2-1.9-.7-3.1-1.8-1-.9-1.7-2-1.9-2.8-.2-.7 0-1.5.4-2Z" />
        </svg>
      </a>
    </aside>
  );
}
