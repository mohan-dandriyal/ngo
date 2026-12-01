import type { Metadata } from "next";
import InnerPagesBanner from "@/components/layouts/InnerPageBanner";
import VolunteerSection from "@/components/volunteer/VolunteerSection";
import { volunteer as volunteerData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Volunteer With Us",
  description: volunteerData.hero.description,
};

export default function VolunteerPage() {
  return (
    <main>
      <InnerPagesBanner
        image={volunteerData.hero.image}
        breadcrumbs={volunteerData.hero.breadcrumbs}
      >
        {volunteerData.hero.title}
      </InnerPagesBanner>
      <VolunteerSection />
    </main>
  );
}
