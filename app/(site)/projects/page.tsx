import type { Metadata } from "next";
import ProjectsPage from "../../projects-pages/ProjectsPage";
import { getSiteSettings } from "../../../sanity/lib/queries";

const title = "All Projects — Ayan Dutta";
const description =
  "Digital marketing and AI automation projects by Ayan Dutta: SEO blog automation, social media engines, WhatsApp campaigns, marketing sites and a Shopify rebrand.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title,
    description,
    url: "/projects",
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default async function Page() {
  return <ProjectsPage settings={await getSiteSettings()} />;
}
