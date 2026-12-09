import { groq } from "next-sanity";
import { client } from "./client";
import { hasSanityConfig } from "../env";
import { urlFor } from "./image";
import type {
  SanityAbout,
  SanityHero,
  SanityProject,
  SanitySiteSettings,
  SanitySong,
  SanityTestimonial,
  PortfolioContent,
} from "./types";

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]`;
export const heroQuery = groq`*[_type == "hero"][0]`;
export const aboutQuery = groq`*[_type == "about"][0]`;
export const projectsQuery = groq`*[_type == "project" && available != false] | order(order asc)`;
export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc)`;
export const songsQuery = groq`*[_type == "song"] | order(order asc)`;

async function safeFetch<T>(query: string): Promise<T | null> {
  if (!hasSanityConfig || !client) return null;
  try {
    return await client.fetch<T>(query);
  } catch (error) {
    console.error("Sanity fetch failed:", error);
    return null;
  }
}

function imageUrl(source: unknown, width = 1200): string | null {
  if (!source || !hasSanityConfig) return null;
  try {
    return urlFor(source as Parameters<typeof urlFor>[0])
      .width(width)
      .auto("format")
      .url();
  } catch {
    return null;
  }
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const [hero, settings, about, projects, testimonials, songs] =
    await Promise.all([
      safeFetch<SanityHero>(heroQuery),
      safeFetch<SanitySiteSettings>(siteSettingsQuery),
      safeFetch<SanityAbout>(aboutQuery),
      safeFetch<
        Array<
          SanityProject & {
            image?: unknown;
          }
        >
      >(projectsQuery),
      safeFetch<SanityTestimonial[]>(testimonialsQuery),
      safeFetch<
        Array<
          SanitySong & {
            image?: unknown;
          }
        >
      >(songsQuery),
    ]);

  return {
    hero: hero
      ? {
          ...hero,
          profileImageUrl: imageUrl(hero.profileImage, 736),
        }
      : null,
    settings,
    about,
    projects: projects
      ? projects.map((p) => ({
          _id: p._id,
          name: p.name,
          description: p.description,
          technologies: p.technologies || [],
          github: p.github || "",
          demo: p.demo || "",
          available: p.available !== false,
          order: p.order,
          imageUrl: imageUrl(p.image, 1600),
        }))
      : null,
    testimonials,
    songs: songs
      ? songs.map((s) => ({
          title: s.title,
          artist: s.artist,
          link: s.link || "",
          order: s.order,
          imageUrl: imageUrl(s.image, 600),
        }))
      : null,
  };
}

export async function getSiteSettings() {
  return safeFetch<SanitySiteSettings>(siteSettingsQuery);
}

export async function getHero() {
  const hero = await safeFetch<SanityHero>(heroQuery);
  if (!hero) return null;
  return {
    ...hero,
    profileImageUrl: imageUrl(hero.profileImage, 736),
  };
}

export async function getAbout() {
  return safeFetch<SanityAbout>(aboutQuery);
}

export async function getProjects() {
  const projects = await safeFetch<
    Array<SanityProject & { image?: unknown }>
  >(projectsQuery);
  if (!projects) return null;
  return projects.map((p) => ({
    ...p,
    imageUrl: imageUrl(p.image, 1600),
  }));
}

export async function getTestimonials() {
  return safeFetch<SanityTestimonial[]>(testimonialsQuery);
}

export async function getSongs() {
  const songs = await safeFetch<Array<SanitySong & { image?: unknown }>>(
    songsQuery,
  );
  if (!songs) return null;
  return songs.map((s) => ({
    ...s,
    imageUrl: imageUrl(s.image, 600),
  }));
}
