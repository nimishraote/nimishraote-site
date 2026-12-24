import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "Thoughts on Leadership, AI, Technology and Life",
  description: "Personal essays by Nimish Raote on leadership, business operations, building AI products, technology, travel and curiosity.",
  path: "/thoughts",
});

export default function ThoughtsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
