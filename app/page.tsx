import type { Metadata } from "next";
import { SiteShell } from "../components/site-shell";
import { createPageMetadata } from "../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "Nimish Raote",
  description: "Personal website and product portfolio of Nimish Raote, including Sports HQ, MoneyWise, InsightLens and You Are the COO.",
  path: "/",
});

export default function HomePage() {
  return <SiteShell />;
}
