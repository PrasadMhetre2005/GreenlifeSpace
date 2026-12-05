"use client";

import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { StatBlock } from "@/components/Testimonial";
import { projects, stats } from "@/lib/data";
import TranslatedCopy from "@/components/TranslatedCopy";
import { localizeProjectServices } from "@/lib/localized";
import { useLanguage } from "@/components/LanguageProvider";

export default function AboutPage() {
  const { dictionary } = useLanguage();
  const translatedProjects = projects.map((project) => localizeProjectServices(project, dictionary));
  return (
    <div className="py-16 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow=""
            title=""
            eyebrowKey="aboutEyebrow"
            titleKey="aboutTitle"
          />
          <div className="mt-6 max-w-prose space-y-4 text-[15px] leading-relaxed text-ink/70">
            <p>
              <TranslatedCopy translationKey="aboutStory1" />
            </p>
            <p>
              <TranslatedCopy translationKey="aboutStory2" />
            </p>
            <p>
              <TranslatedCopy translationKey="aboutStory3" />
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-moss/15 pt-8">
            {stats.map((s) => (
              <StatBlock key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-moss/15 bg-sage/20 shadow-[0_24px_55px_rgba(28,47,38,0.14)]">
            <Image
              src="/img1.jpg"
              alt={dictionary.teamPhotoAlt}
              width={768}
              height={960}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="block aspect-[4/5] w-full object-cover saturate-[1.12] contrast-[1.04]"
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="about-work-title" className="container-page mt-20 lg:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-moss/15 pt-10">
          <div>
            <p className="specimen-tag"><TranslatedCopy translationKey="ourWork" /></p>
            <h2 id="about-work-title" className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
              <TranslatedCopy translationKey="spacesWeCare" />
            </h2>
          </div>
          <a
            href="/our-work"
            className="inline-flex w-fit items-center gap-3 border-b border-moss pb-2 text-sm text-moss transition-colors hover:text-moss-dark"
          >
            <TranslatedCopy translationKey="exploreProjects" /> <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {translatedProjects.map((project) => (
            <a
              key={`${project.client}-${project.location}`}
              href="/our-work"
              className="group overflow-hidden rounded-xl border border-moss/15 bg-white/45 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sage/30">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={`${project.client} greenery project in ${project.location}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-moss">
                  {project.location}
                </p>
                <h3 className="mt-2 font-serif text-xl text-ink">{project.client}</h3>
                <p className="mt-1 text-xs text-ink/55">{project.duration}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70">
                  {project.summary}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="container-page mt-24 border-t border-moss/15 pt-14">
        <SectionHeading eyebrow="" title="" eyebrowKey="howWeWork" titleKey="workPrinciples" />
        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          <div>
            <p className="specimen-tag"><TranslatedCopy translationKey="reliability" /></p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
              <TranslatedCopy translationKey="reliabilityText" />
            </p>
          </div>
          <div>
            <p className="specimen-tag"><TranslatedCopy translationKey="straightTalk" /></p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
              <TranslatedCopy translationKey="straightTalkText" />
            </p>
          </div>
          <div>
            <p className="specimen-tag"><TranslatedCopy translationKey="lowFriction" /></p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
              <TranslatedCopy translationKey="lowFrictionText" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
