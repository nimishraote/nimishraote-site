import type { Metadata } from "next";

export const SITE_NAME = "Nimish Raote";
export const SITE_URL = "https://nimishraote.com";

export const PUBLIC_PATHS = [
  "/",
  "/thoughts",
  "/thoughts/what-building-my-first-ai-app-taught-me",
  "/thoughts/why-building-small-things-still-matters-even-for-leaders",
  "/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel",
  "/thoughts/treat-the-business-like-it-is-yours",
  "/thoughts/the-world-beyond-my-own",
] as const;

function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);
  const openGraph = type === "article"
    ? { title: fullTitle, description, url, siteName: SITE_NAME, type: "article" as const }
    : { title: fullTitle, description, url, siteName: SITE_NAME, type: "website" as const };

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph,
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
