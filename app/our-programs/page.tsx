import type { Metadata } from "next";
import ProjectLayout from "@/components/project/ProjectLayout";
import { projects as projectsData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Our Programs",
  description: projectsData.intro.description,
};

export default function OurProgramsPage() {
  return <ProjectLayout />;
}
