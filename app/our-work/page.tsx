import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import BeforeAfterComparison from "@/components/BeforeAfterComparison";
import ShowcaseGallery from "@/components/ShowcaseGallery";

export const metadata: Metadata = {
  title: "Our Work | Greenlife Spaces",
  description: "Before/after photos and case studies from recent projects.",
};

export default function OurWorkPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow=""
          title=""
          intro=""
          eyebrowKey="workEyebrow"
          titleKey="workTitle"
          introKey="workIntro"
        />
      </div>

      <div className="container-page">
        <BeforeAfterComparison />
      </div>

      <div className="container-page mt-24">
        <SectionHeading eyebrow="" title="" eyebrowKey="caseStudies" titleKey="recentProjects" />
        <ShowcaseGallery />
      </div>
    </div>
  );
}
