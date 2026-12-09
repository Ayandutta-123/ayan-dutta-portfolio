import "../globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { getHero, getSiteSettings } from "../../sanity/lib/queries";

const syne = Syne({
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700", "800"],
});

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export async function generateMetadata(): Promise<Metadata> {
  const [hero, settings] = await Promise.all([getHero(), getSiteSettings()]);
  const name = hero?.name || settings?.title || "Ayan Dutta";
  const title = `${name} — Digital Marketing & AI Automation`;
  const description =
    settings?.description ||
    "Ayan Dutta — Associate Digital Marketer in Bengaluru. Performance marketing, Google Ads, AI-powered SEO automation, B2B lead generation, WhatsApp campaign automation, and social media engines.";

  return {
    title,
    description,
    generator: "Next.js",
    applicationName: name,
    keywords: [
      "Ayan Dutta",
      "digital marketing",
      "performance marketing",
      "AI-powered SEO automation",
      "Google Ads campaign management",
      "B2B digital marketing",
      "SEO strategy",
      "Semrush",
      "Ubersuggest",
      "Meta Ads",
      "social media automation",
      "WhatsApp campaign automation",
      "Meta WhatsApp Cloud API",
      "content marketing",
      "HubSpot CRM",
      "Google Analytics",
      "n8n automation",
      "Webflow CMS",
      "Shopify SEO",
      "FastAPI",
      "Next.js",
      "Claude API",
      "product marketing",
      "Bengaluru digital marketer",
      "Hyperthinks System",
      "portfolio",
    ],
    openGraph: {
      title,
      description,
      siteName: name,
      images: [
        {
          url: "https://user-images.githubusercontent.com/84178696/228620835-e3cc5c9b-72fc-4f54-a628-407ef7b650f5.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en-US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        "https://user-images.githubusercontent.com/84178696/228620835-e3cc5c9b-72fc-4f54-a628-407ef7b650f5.png",
      ],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: false,
        noimageindex: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
  };
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${syne.className} site-shell scroll-smooth scrollbar-thin scrollbar-track-[var(--scrollbar-track)] scrollbar-thumb-[var(--scrollbar-thumb)]`}
    >
      {children}
      <Analytics />
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </div>
  );
}
