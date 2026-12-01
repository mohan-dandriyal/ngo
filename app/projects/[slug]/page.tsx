import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { projects as projectsData } from "@/data/template.json";
import ProjectDetailsLayout from "@/components/project/ProjectDetailsLayout";
import type { ProjectItem } from "@/types/template.type";
import Loading from "@/components/ui/Loading";

const projects = projectsData.projects as ProjectItem[];
type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

async function ProjectDetailsContent({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <ProjectDetailsLayout
      project={project}
      related={projects.filter((item) => item.slug !== slug).slice(0, 2)}
    />
  );
}

export default function ProjectDetailsPage({ params }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <ProjectDetailsContent params={params} />
    </Suspense>
  );
}
