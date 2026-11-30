import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { projects } from '@/data/projects';
import { CasePresentation } from '@/components/mobile/CasePresentation';

export async function generateStaticParams() {
  return projects.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study | Aryan Amdavadi`,
    description: project.caseStudy?.problem || project.problem,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.caseStudy?.problem || project.problem,
      images: project.image ? [{ url: project.image, alt: project.alt }] : [],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projectIndex = projects.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  if (!project.caseStudy) {
    notFound();
  }

  return <CasePresentation projectIndex={projectIndex} />;
}
