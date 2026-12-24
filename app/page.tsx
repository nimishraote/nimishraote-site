import type { Metadata } from "next";
import { SiteShell } from "../components/site-shell";
import { createPageMetadata, HOME_TITLE, HOME_DESCRIPTION, homeStructuredData } from "../lib/site-seo";
import { JsonLd } from "../components/json-ld";

export const metadata: Metadata = createPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return <><JsonLd data={homeStructuredData()} /><SiteShell /></>;
}
