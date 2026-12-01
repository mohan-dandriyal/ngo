import type { Metadata } from "next";
import ProjectLayout from "@/components/project/ProjectLayout";
import { projects as projectsData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsData.intro.description,
};

export default function ProjectsPage() {
  return <ProjectLayout />;
}
