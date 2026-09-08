import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "Why Building Small Things Still Matters, Even for Leaders",
  description: "Why staying close to making, iteration and execution can sharpen judgment and make senior leadership stronger.",
  path: "/thoughts/why-building-small-things-still-matters-even-for-leaders",
  type: "article",
});

export default function ArticleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
