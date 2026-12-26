import type { SanityAbout } from "../../sanity/lib/types";

/** Text shared by the About section on Home and the About page. */
const defaults = {
  headline: "I BUILD GROWTH ENGINES, AUTOMATE MARKETING, SCALE BRANDS.",
  paragraphs: [
    "I specialize in performance marketing, B2B digital marketing, and AI-powered SEO automation. From Google Ads campaigns across GCC and Indian Tier-1 cities to high-converting website content, I help brands generate qualified leads and scale organic growth.",
    "I blend Semrush, Ubersuggest, Meta Ads, HubSpot CRM, and Google Analytics with hands-on creative production in Canva, Adobe Photoshop, and Lightroom — so strategy and execution stay in one loop.",
    "Beyond paid media, I build AI content automation systems, social media engines, and WhatsApp campaign platforms using Next.js, FastAPI, Claude API, n8n, and the Meta WhatsApp Cloud API — cutting manual marketing effort by up to 90%.",
    "I've shipped Shopify brand repositioning, Webflow CMS publishing pipelines, product marketing for AI startups, and email nurture programs that drive engagement across B2B funnels.",
    "I'm currently building growth systems at Hyperthinks System and always open to collaborations in digital marketing, SEO strategy, and marketing automation.",
  ],
  marketingTools:
    "Canva, Microsoft Office Suite (Word, Advanced Excel, PowerPoint), Adobe Photoshop & Lightroom, WordPress, Shopify, Semrush, SEO, Meta Ads, Google Ads, Reddit Ads, HubSpot CRM.",
  automationStack:
    "SQL, Python, Postman, N8N, Webflow, Cursor AI, Emergent, Meta API, Railway.app, Brevo, Vercel.",
  analytics: "Google Analytics, Power BI, Looker Studio, JIRA, Ubersuggest.",
};

export const getAboutContent = (about?: SanityAbout | null) => ({
  headline: about?.headline || defaults.headline,
  paragraphs: about?.paragraphs?.length
    ? about.paragraphs
    : defaults.paragraphs,
  tools: [
    {
      title: "Marketing Tools",
      text: about?.frontendTools || defaults.marketingTools,
    },
    {
      title: "Automation Stack",
      text: about?.backendTools || defaults.automationStack,
    },
    {
      title: "Analytics & Ads",
      text: about?.uiLibraries || defaults.analytics,
    },
  ],
});
