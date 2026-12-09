import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export type SanityHero = {
  name?: string;
  leftText?: string;
  companyName?: string;
  companyUrl?: string;
  rightText?: string;
  bookCallUrl?: string;
  profileImage?: SanityImageSource;
  profileImageUrl?: string | null;
};

export type SanitySiteSettings = {
  title?: string;
  description?: string;
  bookCallUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  email?: string;
};

export type SanityAbout = {
  headline?: string;
  paragraphs?: string[];
  frontendTools?: string;
  backendTools?: string;
  uiLibraries?: string;
  songsNote?: string;
};

export type SanityProject = {
  _id: string;
  name: string;
  description: string;
  technologies?: string[];
  github?: string;
  demo?: string;
  available?: boolean;
  order?: number;
  imageUrl?: string | null;
};

export type SanityTestimonial = {
  _id?: string;
  name: string;
  role?: string;
  company?: string;
  testimonial: string;
  order?: number;
};

export type SanitySong = {
  title: string;
  artist: string;
  link?: string;
  order?: number;
  imageUrl?: string | null;
};

export type PortfolioContent = {
  hero: SanityHero | null;
  settings: SanitySiteSettings | null;
  about: SanityAbout | null;
  projects: SanityProject[] | null;
  testimonials: SanityTestimonial[] | null;
  songs: SanitySong[] | null;
};
