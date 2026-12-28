import type { Metadata } from "next";
import { thoughts } from "./thoughts";

export const SITE_NAME = "Nimish Raote";
export const SITE_URL = "https://nimishraote.com";
export const HOME_TITLE = "Nimish Raote | Business Leader, Strategy & Technology";
export const HOME_DESCRIPTION = "Personal website of Nimish Raote, a business operations and strategy leader at Fanatics, formerly at TikTok, and builder of digital products. Writing on leadership, AI, technology, and travel.";
export const AUTHOR_URL = SITE_URL + "/#about";
export const AUTHOR_ID = SITE_URL + "/#person";
export const LINKEDIN_URL = "https://www.linkedin.com/in/nimish-raote-1342697";

export const PUBLIC_PATHS = ["/", "/thoughts", ...thoughts.map((thought) => thought.href)];

export function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : new URL(path, SITE_URL).href;
}

export function createPageMetadata({
  title, description, path, type = "website", images = [], datePublished, dateModified,
}: {
  title: string; description: string; path: string; type?: "website" | "article";
  images?: string[]; datePublished?: string; dateModified?: string;
}): Metadata {
  const fullTitle = title === SITE_NAME || title.endsWith("| " + SITE_NAME) || title.startsWith(SITE_NAME + " | ") ? title : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);
  const socialImages = images.length ? images.map(absoluteUrl) : undefined;
  const openGraph = type === "article"
    ? { title: fullTitle, description, url, siteName: SITE_NAME, type: "article" as const,
        authors: [AUTHOR_URL], publishedTime: datePublished, modifiedTime: dateModified, images: socialImages }
    : { title: fullTitle, description, url, siteName: SITE_NAME, type: "website" as const, images: socialImages };
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    authors: [{ name: SITE_NAME, url: AUTHOR_URL }],
    creator: SITE_NAME,
    openGraph,
    twitter: {
      card: socialImages ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images: socialImages,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export function getThought(number: string) {
  const thought = thoughts.find((item) => item.number === number);
  if (!thought) throw new Error("Unknown article number: " + number);
  return thought;
}

export function createArticleMetadata(number: string): Metadata {
  const thought = getThought(number);
  return createPageMetadata({
    title: thought.searchTitle, description: thought.searchDescription, path: thought.href,
    type: "article", images: thought.images?.slice(0, 1), datePublished: thought.datePublished, dateModified: thought.dateModified,
  });
}

export function personStructuredData() {
  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: SITE_NAME,
    url: AUTHOR_URL,
    image: absoluteUrl("/nimish.jpg"),
    description: "Business operations and strategy leader, digital product builder and writer.",
    worksFor: { "@type": "Organization", name: "Fanatics" },
    sameAs: [LINKEDIN_URL],
  };
}

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": SITE_URL + "/#website", name: SITE_NAME, url: SITE_URL, publisher: { "@id": AUTHOR_ID } },
      { "@type": "ProfilePage", "@id": SITE_URL + "/#profile", url: SITE_URL, name: SITE_NAME, mainEntity: { "@id": AUTHOR_ID } },
      { "@type": "WebSite", "@id": "https://rabbitholes.nimishraote.com/#website", name: "Rabbit Holes", url: "https://rabbitholes.nimishraote.com/", description: "Explore trending Google searches in the US and around the world through articles and curated learning resources.", creator: { "@id": AUTHOR_ID } },
      personStructuredData(),
    ],
  };
}

function breadcrumbStructuredData(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function thoughtsStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl("/thoughts") + "#collection",
        url: absoluteUrl("/thoughts"),
        name: "Thoughts",
        isPartOf: { "@id": SITE_URL + "/#website" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: thoughts.map((thought, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: thought.title,
            url: absoluteUrl(thought.href),
          })),
        },
      },
      breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Thoughts", path: "/thoughts" }]),
    ],
  };
}

export function articleStructuredData(number: string) {
  const thought = getThought(number);
  const url = absoluteUrl(thought.href);
  return {
    "@context": "https://schema.org",
    "@graph": [{
    "@type": "BlogPosting",
    "@id": url + "#article",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: thought.title,
    description: thought.searchDescription,
    author: { "@type": "Person", "@id": AUTHOR_ID, name: SITE_NAME, url: AUTHOR_URL, sameAs: [LINKEDIN_URL] },
    publisher: { "@type": "Person", "@id": AUTHOR_ID, name: SITE_NAME, url: AUTHOR_URL },
    inLanguage: "en",
    ...(thought.datePublished ? { datePublished: thought.datePublished } : {}),
    ...(thought.dateModified ? { dateModified: thought.dateModified } : {}),
    ...(thought.images?.length ? { image: thought.images.map(absoluteUrl) } : {}),
    isPartOf: { "@id": absoluteUrl("/thoughts") + "#collection" },
    }, breadcrumbStructuredData([
      { name: "Home", path: "/" },
      { name: "Thoughts", path: "/thoughts" },
      { name: thought.title, path: thought.href },
    ])],
  };
}
