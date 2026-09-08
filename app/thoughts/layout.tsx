import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "Thoughts",
  description: "Notes by Nimish Raote on leadership, building, work, technology and curiosity.",
  path: "/thoughts",
});

export default function ThoughtsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
