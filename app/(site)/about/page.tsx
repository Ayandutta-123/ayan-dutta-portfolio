import type { Metadata } from "next";
import AboutPage from "../../about-page/AboutPage";
import { getAbout, getSiteSettings } from "../../../sanity/lib/queries";

const title = "About — Ayan Dutta";
const description =
  "About Ayan Dutta, a digital marketer in Bengaluru: performance marketing, AI-powered SEO automation, tools, and education (PGDM in Marketing and B.C.A).";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title,
    description,
    url: "/about",
    images: ["/og-image.png"],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default async function Page() {
  const [about, settings] = await Promise.all([getAbout(), getSiteSettings()]);
  return <AboutPage about={about} settings={settings} />;
}
