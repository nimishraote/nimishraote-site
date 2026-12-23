import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "The World Beyond My Own",
  description: "A personal reflection on travel, culture, and how experiencing the world has shaped my perspective on life.",
  path: "/thoughts/the-world-beyond-my-own",
  type: "article",
});

export default function ArticleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
