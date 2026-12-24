import { PUBLIC_PATHS, absoluteUrl } from "../../lib/site-seo";
import { thoughts } from "../../lib/thoughts";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => (({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" } as Record<string, string>)[character] ?? character));
}

export function GET() {
  const urls = PUBLIC_PATHS.map((path) => {
    const thought = thoughts.find((item) => item.href === path);
    const lastModified = thought?.dateModified ?? thought?.datePublished;
    const images = thought?.images?.map((image) =>
      "<image:image><image:loc>" + escapeXml(absoluteUrl(image)) + "</image:loc></image:image>"
    ).join("") ?? "";
    return "<url><loc>" + escapeXml(absoluteUrl(path)) + "</loc>" +
      (lastModified ? "<lastmod>" + escapeXml(lastModified) + "</lastmod>" : "") +
      images + "</url>";
  }).join("\n");
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    urls + "\n</urlset>\n";
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
