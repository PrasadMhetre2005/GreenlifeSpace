import {
  projects,
  services,
  stats,
  testimonials,
  type Project,
  type Service,
} from "@/lib/data";
import type { TranslationDictionary, TranslationKey } from "@/components/LanguageProvider";

const serviceKeys: Record<string, { name: TranslationKey; short: TranslationKey; description: TranslationKey }> = {
  "plant-styling": {
    name: "servicePlantStyling",
    short: "servicePlantStylingShort",
    description: "servicePlantStylingDescription",
  },
  "plant-maintenance": {
    name: "servicePlantMaintenance",
    short: "servicePlantMaintenanceShort",
    description: "servicePlantMaintenanceDescription",
  },
  "plant-polishing": {
    name: "servicePlantPolishing",
    short: "servicePlantPolishingShort",
    description: "servicePlantPolishingDescription",
  },
  "office-greening": {
    name: "serviceOfficeGreening",
    short: "serviceOfficeGreeningShort",
    description: "serviceOfficeGreeningDescription",
  },
  "event-styling": {
    name: "serviceEventStyling",
    short: "serviceEventStylingShort",
    description: "serviceEventStylingDescription",
  },
  "plant-doctor": {
    name: "servicePlantDoctor",
    short: "servicePlantDoctorShort",
    description: "servicePlantDoctorDescription",
  },
};

const statKeys: Record<string, TranslationKey> = {
  "Plants maintained": "plantsMaintained",
  "Happy customers": "happyCustomers",
  "Years of experience": "yearsExperience",
};

const testimonialKeys: Record<string, TranslationKey> = {
  "Aditi Rao": "testimonialAditi",
  "Farhan Sheikh": "testimonialFarhan",
  "Priya Menon": "testimonialPriya",
};

export function localizeServices(dictionary: TranslationDictionary): Service[] {
  return services.map((service) => {
    const keys = serviceKeys[service.slug];
    const startingPrice = service.startingPrice === "Custom quote"
      ? dictionary.customQuote
      : service.startingPrice.startsWith("From ")
        ? `${dictionary.priceFrom} ${service.startingPrice.slice(5).replace(" / visit", ` ${dictionary.perVisit}`)}`
        : service.startingPrice;
    return keys
      ? {
          ...service,
          name: dictionary[keys.name],
          short: dictionary[keys.short],
          description: dictionary[keys.description],
          startingPrice,
        }
      : service;
  });
}

export function localizeStats(dictionary: TranslationDictionary) {
  return stats.map((stat) => ({
    ...stat,
    label: statKeys[stat.label] ? dictionary[statKeys[stat.label]] : stat.label,
  }));
}

export function localizeTestimonials(dictionary: TranslationDictionary) {
  return testimonials.map((testimonial) => ({
    ...testimonial,
    quote: dictionary[testimonialKeys[testimonial.name] ?? "testimonialAditi"],
  }));
}

export function localizeProjectServices(project: Project, dictionary: TranslationDictionary): Project {
  const serviceNameByLabel: Record<string, TranslationKey> = {
    "Plant Styling": "servicePlantStyling",
    "Plant Maintenance": "servicePlantMaintenance",
    "Plant Polishing": "servicePlantPolishing",
    "Office Greening": "serviceOfficeGreening",
    "Event & Hotel Styling": "serviceEventStyling",
    "Plant Doctor Visit": "servicePlantDoctor",
  };
  const projectSummaryKeyByClient: Record<string, TranslationKey> = {
    "Meridian Coworks": "projectMeridianSummary",
    "The Ivy Room Café": "projectIvySummary",
    "Solstice Hotel": "projectSolsticeSummary",
  };
  return {
    ...project,
    summary: projectSummaryKeyByClient[project.client]
      ? dictionary[projectSummaryKeyByClient[project.client]]
      : project.summary,
    servicesPerformed: project.servicesPerformed.map((name) =>
      serviceNameByLabel[name] ? dictionary[serviceNameByLabel[name]] : name,
    ),
  };
}
