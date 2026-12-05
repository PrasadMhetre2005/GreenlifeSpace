"use client";

import { useState } from "react";
import { postJSON } from "@/lib/api";
import { useLanguage } from "@/components/LanguageProvider";

type Status = "idle" | "submitting" | "success" | "error";

export default function InquiryForm() {
  const { dictionary } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [whatsappConsentGiven, setWhatsappConsentGiven] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email") || null,
      subject: form.get("subject"),
      message: form.get("message"),
      whatsappConsent: form.get("whatsappConsent") === "on",
    };

    try {
      const result = await postJSON<{ whatsappNotificationSent: boolean }>("/api/inquiries", payload);
      setWhatsappSent(result.whatsappNotificationSent);
      setWhatsappConsentGiven(payload.whatsappConsent);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border-t border-moss/20 pt-8">
        <p className="specimen-tag">{dictionary.inquirySaved}</p>
        <h2 className="mt-3 font-serif text-2xl text-ink">
          {dictionary.inquiryThanks}
        </h2>
        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink/70">
          {whatsappSent
            ? dictionary.inquirySentToWhatsapp
            : whatsappConsentGiven
              ? dictionary.whatsappNotConfigured
              : dictionary.whatsappNotRequested}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="text-sm text-ink/70">{dictionary.name}</label>
        <input id="name" name="name" required className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm text-ink/70">{dictionary.phone}</label>
        <input id="phone" name="phone" type="tel" required className="input mt-1.5" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="email" className="text-sm text-ink/70">{dictionary.emailOptional}</label>
        <input id="email" name="email" type="email" className="input mt-1.5" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="subject" className="text-sm text-ink/70">{dictionary.subject}</label>
        <input id="subject" name="subject" required className="input mt-1.5" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm text-ink/70">{dictionary.message}</label>
        <textarea id="message" name="message" rows={5} required className="input mt-1.5" />
      </div>

      {status === "error" && (
        <p className="sm:col-span-2 text-sm text-red-700">{errorMessage}</p>
      )}

      <label className="sm:col-span-2 flex items-start gap-3 text-sm leading-relaxed text-ink/70">
        <input type="checkbox" name="whatsappConsent" className="mt-1 accent-moss" />
        <span>{dictionary.whatsappConsent}</span>
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-sm bg-moss px-6 py-3 text-[15px] text-greige transition-colors hover:bg-moss-dark disabled:opacity-60"
        >
          {status === "submitting" ? dictionary.sending : dictionary.sendInquiryAction}
        </button>
      </div>
    </form>
  );
}
