import type { Metadata } from "next";
import { createArticleMetadata } from "../../../lib/site-seo";

export const metadata: Metadata = createArticleMetadata("07");

export default function ArticleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
