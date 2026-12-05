"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getJSON } from "@/lib/api";
import { projects, type Project } from "@/lib/data";
import { useLanguage, type TranslationKey } from "@/components/LanguageProvider";
import { localizeProjectServices } from "@/lib/localized";
import glassDecorationView from "../photos/glass decoration veiw.jpg";
import plantCareGirlImage from "../photos/plant care girl.jpeg";
import waterThowingImage from "../photos/water thwoing.jpg";
import threeWallPlant from "../photos/three wall plant.jpg";

type ShowcaseRecord = {
  id: string;
  clientName: string;
  location: string;
  duration: string;
  summary: string;
  visualTone: Project["tone"];
  services: string[];
};

function formatService(slug: string) {
  const labels: Record<string, string> = {
    "plant-styling": "Plant Styling",
    "plant-maintenance": "Plant Maintenance",
    "plant-polishing": "Plant Polishing",
    "office-greening": "Office Greening",
    "event-styling": "Event & Hotel Styling",
    "plant-doctor": "Plant Doctor Visit",
  };
  return labels[slug] ?? slug.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
}

function imageForProject(record: ShowcaseRecord): Project["image"] {
  if (record.services.includes("plant-maintenance")) return plantCareGirlImage;
  if (record.services.includes("plant-styling")) return threeWallPlant;
  if (record.services.includes("event-styling")) return waterThowingImage;
  if (record.visualTone === "sage") return threeWallPlant;
  if (record.visualTone === "ochre") return waterThowingImage;
  return glassDecorationView;
}

const serviceFilterKeys: Record<string, TranslationKey> = {
  "Plant Styling": "servicePlantStyling",
  "Plant Maintenance": "servicePlantMaintenance",
  "Plant Polishing": "servicePlantPolishing",
  "Office Greening": "serviceOfficeGreening",
  "Event & Hotel Styling": "serviceEventStyling",
  "Plant Doctor Visit": "servicePlantDoctor",
};

export default function ShowcaseGallery() {
  const { dictionary } = useLanguage();
  const [items, setItems] = useState<Project[]>(projects);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  useEffect(() => {
    getJSON<ShowcaseRecord[]>("/api/showcase")
      .then((records) => {
        setItems(records.length > 0 ? records.map((record) => ({
          client: record.clientName,
          location: record.location,
          duration: record.duration,
          summary: record.summary,
          servicesPerformed: record.services.map(formatService),
          image: imageForProject(record),
          tone: record.visualTone,
        })) : projects);
        setError("");
      })
      .catch(() => {
        setItems(projects);
        setError(dictionary.reconnectingGallery);
      });
  }, [dictionary.reconnectingGallery]);

  const filters = Array.from(new Set(items.flatMap((item) => item.servicesPerformed)));
  const localizedItems = items.map((item) => localizeProjectServices(item, dictionary));
  const visible = filter === "all"
    ? localizedItems
    : localizedItems.filter((item, index) => items[index].servicesPerformed.includes(filter));

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        <button type="button" onClick={() => setFilter("all")} className={`border px-3 py-2 text-xs transition-colors ${filter === "all" ? "border-moss bg-moss text-greige" : "border-moss/20 text-ink/70 hover:border-moss"}`}>
          {dictionary.all}
        </button>
        {filters.map((item) => (
          <button key={item} type="button" onClick={() => setFilter(item)} className={`border px-3 py-2 text-xs transition-colors ${filter === item ? "border-moss bg-moss text-greige" : "border-moss/20 text-ink/70 hover:border-moss"}`}>
            {serviceFilterKeys[item] ? dictionary[serviceFilterKeys[item]] : item}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-12 sm:grid-cols-3">
        {error && <p role="status" className="text-sm text-ink/55 sm:col-span-3">{error}</p>}
        {visible.length === 0 && !error && <p className="text-sm text-ink/60">{dictionary.noProjects}</p>}
        {visible.map((project) => (
          <article key={`${project.client}-${project.location}`}>
            <div className="overflow-hidden rounded-2xl border border-moss/10 bg-sage/10">
              <Image
                src={project.image ?? glassDecorationView}
                alt={`${project.client} project in ${project.location}`}
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-4 font-serif text-xl text-ink">{project.client}</h3>
            <p className="mt-1 text-sm text-ink/60">{project.location} — {project.duration}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{project.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.servicesPerformed.map((service) => <li key={service} className="bg-sage px-2.5 py-1 text-xs text-moss-dark">{service}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}