import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, hasSanityConfig } from "../env";

export const client = hasSanityConfig
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      // Skip CDN so Studio publishes show on the site within seconds
      useCdn: false,
      perspective: "published",
    })
  : null;
