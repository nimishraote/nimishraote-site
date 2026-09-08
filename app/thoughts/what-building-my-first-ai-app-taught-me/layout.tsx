import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "What Building My First AI App Taught Me",
  description: "A reflection on building InsightLens, reconnecting with technology, and what making a real AI product taught me.",
  path: "/thoughts/what-building-my-first-ai-app-taught-me",
  type: "article",
});

export default function ArticleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
