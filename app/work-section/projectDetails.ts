/** Pictures available for the "How it works" steps on a project page. */
export type StepIcon =
  | "approve"
  | "bot"
  | "chart"
  | "compare"
  | "create"
  | "design"
  | "news"
  | "promote"
  | "publish"
  | "review"
  | "schedule"
  | "search"
  | "send"
  | "sheet"
  | "store"
  | "target"
  | "write";

export type ProjectPhoto = {
  /** Path inside the public folder, e.g. "/projects/my-photo.png" */
  src: string;
  /** Short description of what the photo shows */
  alt: string;
};

export type ProjectProps = {
  id: number;
  slug?: string;
  name: string;
  description: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  technologies: string[];
  github: string;
  demo: string;
  image: string | any;
  available: boolean;
};

export type Project = ProjectProps & {
  /** Page address: /projects/<slug> */
  slug: string;
  steps: { icon: StepIcon; label: string }[];
  photos: ProjectPhoto[];
};

/** How many projects show on the home page. All of them show on /projects. */
export const HOME_PROJECT_COUNT = 3;

/**
 * To add a project, copy one block below and change the details.
 * Its card and its own page are created automatically.
 * To add photos, put them in public/projects and list them in "photos":
 *   photos: [{ src: "/projects/my-photo.png", alt: "Review dashboard" }],
 * The first photo is also used on the project's card.
 */
export const devProjects: Project[] = [
  {
    id: 0,
    slug: "ai-seo-blog-automation",
    name: "AI-Powered SEO Blog Automation System",
    steps: [
      { icon: "search", label: "Find keywords" },
      { icon: "write", label: "Draft with Claude" },
      { icon: "review", label: "Human review" },
      { icon: "publish", label: "Publish to sites" },
    ],
    photos: [],
    description:
      "End-to-end AI SEO content automation that finds high-intent keywords, maps competitor gaps, drafts long-form SEO blog posts with Claude, and publishes after human QA to WordPress, Blogger, and static sites.",
    problem:
      "Producing blog content that ranks on Google requires intensive keyword research, competitor gap analysis, long-form drafting, on-page SEO formatting, and multi-site publishing. Done manually, this workflow is slow, repetitive, and rarely data-driven — limiting organic traffic growth and SEO ROI.",
    solution:
      "Designed and built a fully automated SEO blog automation platform that discovers high-traffic search terms, analyses competitor content gaps, and uses generative AI (Claude API) to produce long-form, SEO-optimised articles. Editors review and approve drafts in a Kanban dashboard; approved posts are auto-published across company websites with consistent formatting and schema.",
    highlights: [
      "Data-Driven Keyword Discovery: Uses Ubersuggest SEO metrics (search volume, keyword difficulty, CPC) plus competitor scraping to score, prioritise, and rank content topics by traffic potential.",
      "On-Page SEO Optimisation Pipeline: Auto-generates title tags, meta descriptions, H1–H3 heading structures, internal links, and schema markup before publish to improve crawlability and SERP performance.",
      "Human-in-the-Loop (HITL) Quality Control: Kanban-style review dashboard with Microsoft Teams alerts enforces brand-safe QA before any article goes live.",
      "Multi-Channel Content Distribution: Pushes approved HTML to MinIO-hosted static blogs, WordPress REST API, and Google Blogger via OAuth for scalable multi-site publishing.",
    ],
    technologies: [
      "FastAPI",
      "Next.js",
      "MinIO Object Storage",
      "Ubersuggest API",
      "WordPress API",
      "OAuth",
      "Claude API",
    ],
    github: "https://github.com/",
    demo: "",
    image: require(".//../../public/projects/ai.png"),
    available: true,
  },
  {
    id: 1,
    slug: "social-media-engine",
    name: "AI-Powered Multi-Channel Social Media Engine",
    steps: [
      { icon: "news", label: "Collect news" },
      { icon: "create", label: "Create the post" },
      { icon: "approve", label: "One-click approval" },
      { icon: "send", label: "Auto-post" },
    ],
    photos: [],
    description:
      "Hands-free social media automation that scrapes industry news, competitor activity, and product manuals to generate brand-approved captions and Placid images for Instagram and LinkedIn — with one-click Microsoft Teams approval before auto-posting.",
    problem:
      "Keeping a brand active on social media is a relentless chore — marketing teams spend hours tracking industry news and competitor moves, remembering to promote every product, and designing graphics and captions for each post.",
    solution:
      "Created a hands-free social media engine that runs automatically in the background, sourcing trending industry news, competitor activity, and internal product manuals to generate captions and images in brand-approved templates via Placid, then sending a preview for one-click team approval before auto-posting.",
    highlights: [
      "Rotational Content Engines: Runs three distinct scraping and generation pipelines (Industry News, Competitor Monitoring, Product Promotion) on a fixed weekly schedule.",
      "Automated Asset Creation: Parses raw data (including web scrapes and internal PDFs) and passes it through an AI pipeline to generate publish-ready text and images.",
      "Frictionless Approval: Integrates directly with Microsoft Teams via webhooks, requiring only a one-click human approval before automated publishing.",
      "Fair-Share Algorithm: Cycles through all internal products stored in Google Drive evenly to ensure lesser-known items get equal promotional visibility.",
    ],
    technologies: [
      "Web Scraping",
      "PDF/Document Parsing",
      "Cron Scheduling",
      "Instagram API",
      "LinkedIn API",
      "Microsoft Teams Webhooks",
    ],
    github: "https://github.com/",
    demo: "",
    image: require(".//../../public/projects/mechx.png"),
    available: true,
  },
  {
    id: 2,
    slug: "whatsapp-campaign-hub",
    name: "WhatsApp Campaign Hub",
    steps: [
      { icon: "sheet", label: "Upload Excel list" },
      { icon: "bot", label: "AI writes template" },
      { icon: "schedule", label: "Schedule" },
      { icon: "chart", label: "Track results" },
    ],
    photos: [],
    description:
      "Centralized WhatsApp outreach portal on the official Meta Cloud API — Excel contact uploads, Claude AI template chat, multi-campaign scheduling, anti-ban send queues, and live delivery analytics for up to 10,000 messages per day.",
    problem:
      "Mass WhatsApp messaging is usually developer-heavy and risky — teams struggle to draft high-converting templates, manage large client lists, schedule concurrent campaigns, stay within platform rate limits, and prove who actually received or read each message.",
    solution:
      "Built a centralized web portal that makes mass messaging as easy as sending an email; non-technical staff can upload an Excel list of clients or chat directly with a built-in Claude AI bot to instantly generate perfectly crafted message templates without leaving the app. Users can set up multiple concurrent campaigns, schedule them to launch automatically at any specific date and time, and reliably send up to 10,000 messages per day, with the system handling bulk delivery automatically, preventing account bans by pacing messages, and providing a real-time dashboard showing exactly who received and read the outreach.",
    highlights: [
      "AI-Powered Template Generation: Integrated a conversational Claude AI bot directly into the interface, allowing users to instantly draft, refine, and save high-converting message templates via natural chat.",
      "High-Volume Multi-Campaign Management: Enables the creation and management of multiple active campaigns simultaneously, with backend infrastructure scaled to reliably process and deliver up to 10,000 messages per day.",
      "Precision Scheduling: Features a robust scheduling engine (using node-cron) that allows users to queue campaigns for precise automated delivery on any future date and time.",
      "Anti-Ban Sending Logic: Implements an automated 1-second delay queue between messages to ensure strict compliance with platform limits and avoid account suspension.",
      "Real-Time Analytics: Processes webhooks to track and display exact delivery metrics (sent, delivered, read, failed) on a live dashboard.",
      "Enterprise Compliance: Built using the 100% official Meta API to ensure zero ban risk and professional branding for B2B outreach.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "PostgreSQL",
      "Meta WhatsApp Cloud API",
      "Anthropic Claude API",
      "Webhooks",
      "node-cron",
    ],
    github: "https://github.com/",
    demo: "",
    image: require(".//../../public/projects/cloth.png"),
    available: true,
  },
  {
    id: 3,
    slug: "hyperpark-marketing-site",
    name: "HyperPark Marketing Site",
    steps: [
      { icon: "search", label: "SEO research" },
      { icon: "write", label: "Website copy" },
      { icon: "design", label: "Graphics" },
      { icon: "promote", label: "Digital marketing" },
    ],
    photos: [],
    description:
      "Led website content and graphics for HyperPark, a smart parking solution — high-SEO copy with Semrush and Ubersuggest, wireframes and creatives in Canva and Adobe, plus organic and paid digital marketing to drive B2B lead generation.",
    highlights: [
      "SEO Website Copy: Search-focused website content written with Semrush and Ubersuggest.",
      "Wireframes and Creatives: Page wireframes and graphics made in Canva and Adobe.",
      "Organic and Paid Marketing: Digital marketing to drive B2B lead generation.",
    ],
    technologies: ["SEO", "Semrush", "Canva"],
    github: "https://github.com/",
    demo: "",
    image: require(".//../../public/projects/solar.png"),
    available: true,
  },
  {
    id: 4,
    slug: "ritebite-shopify-rebrand",
    name: "Ritebite Shopify Rebrand",
    steps: [
      { icon: "review", label: "Store surveys" },
      { icon: "compare", label: "Competitor analysis" },
      { icon: "target", label: "New positioning" },
      { icon: "store", label: "Shopify store" },
    ],
    photos: [],
    description:
      "Strategic brand repositioning and Shopify e-commerce website development for Ritebite (Naturell India) — store surveys, competitive analysis, and a kids-focused digital brand experience built for conversion and SEO visibility.",
    highlights: [
      "Store Surveys: In-store research to guide the brand repositioning.",
      "Competitive Analysis: A review of competing brands to shape the new direction.",
      "Kids-Focused Digital Experience: A Shopify store built for conversion and SEO visibility.",
    ],
    technologies: ["Shopify", "Brand Strategy", "E-commerce SEO"],
    github: "https://github.com/",
    demo: "",
    image: require(".//../../public/projects/nova.png"),
    available: true,
  },
];

export const designProjects = [
  {
    id: 1,
    name: "Hebron Statup Lab Website",
    description:
      "SkyWatch is a convenient and user-friendly tool that allows you to quickly and easily check the current.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Fhsl.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 2,
    name: "RAGS Scrubs Website",
    description:
      "An image generator website that allows users to generate, combine, and download images.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Frags.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 3,
    name: "Crown Branding Agency Website",
    description:
      "A website that reduces the length of your URL using Bit.ly's API",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image:
      "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Fcrown.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 4,
    name: "Titi Mobile App",
    description:
      "TMTM helps you find people who are headed to the same location as you, so you can share a ride and split the cost with them.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Ftiti.webp&w=1920&q=75",
    available: false,
  },
];
