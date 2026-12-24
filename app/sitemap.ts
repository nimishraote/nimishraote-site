import type { MetadataRoute } from "next";
import { PUBLIC_PATHS, SITE_URL, absoluteUrl } from "../lib/site-seo";
import { thoughts } from "../lib/thoughts";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => {
    const thought = thoughts.find((item) => item.href === path);
    const lastModified = thought?.dateModified ?? thought?.datePublished;
    return {
      url: path === "/" ? SITE_URL : absoluteUrl(path),
      ...(lastModified ? { lastModified } : {}),
      ...(thought?.images?.length ? { images: thought.images.map(absoluteUrl) } : {}),
    };
  });
}
