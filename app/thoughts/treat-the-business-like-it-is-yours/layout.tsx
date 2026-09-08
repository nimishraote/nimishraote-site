import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "What I’m Taking With Me From TikTok to Fanatics",
  description: "Reflections on ownership, leadership, people and the lessons I am carrying from TikTok into my next chapter at Fanatics.",
  path: "/thoughts/treat-the-business-like-it-is-yours",
  type: "article",
});

export default function ArticleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
