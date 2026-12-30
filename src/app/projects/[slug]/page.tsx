import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_SUMMARIES } from "@/data/projects-summary";
import { getProjectDetail } from "@/data/projects-detail";
import ProjectCaseStudyClient from "@/components/projects/ProjectCaseStudyClient";

export function generateStaticParams() {
  return PROJECT_SUMMARIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project } = getProjectDetail(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { project, prevProject, nextProject } = getProjectDetail(slug);

  if (!project) {
    notFound();
  }

  return (
    <ProjectCaseStudyClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
