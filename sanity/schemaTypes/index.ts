import { type SchemaTypeDefinition } from "sanity";
import { siteSettings } from "./siteSettings";
import { hero } from "./hero";
import { about } from "./about";
import { project } from "./project";
import { testimonial } from "./testimonial";
import { song } from "./song";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  hero,
  about,
  project,
  testimonial,
  song,
];
