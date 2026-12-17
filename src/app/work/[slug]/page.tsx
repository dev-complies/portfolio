import { Suspense } from "react";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import ProjectDetailClient from "@/components/ProjectDetailClient";

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectDetailClient project={project} />;
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="min-h-screen w-full bg-[#141516]" />}
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}
