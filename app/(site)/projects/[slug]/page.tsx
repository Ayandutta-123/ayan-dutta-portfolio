import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "../../../projects-pages/ProjectPage";
import { devProjects } from "../../../work-section/projectDetails";
import { getSiteSettings } from "../../../../sanity/lib/queries";

type PageProps = { params: Promise<{ slug: string }> };

const findProject = async (params: PageProps["params"]) => {
  const { slug } = await params;
  return devProjects.find((project) => project.slug === slug);
};

export const dynamicParams = false;

export function generateStaticParams() {
  return devProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) return {};

  const title = `${project.name} — Ayan Dutta`;
  const { description, slug, photos } = project;
  const images = [photos[0]?.src || "/og-image.png"];

  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description,
      url: `/projects/${slug}`,
      images,
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: PageProps) {
  const project = await findProject(params);
  if (!project) notFound();
  return <ProjectPage project={project} settings={await getSiteSettings()} />;
}
