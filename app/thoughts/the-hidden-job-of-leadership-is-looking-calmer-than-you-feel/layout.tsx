import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/site-seo";

export const metadata: Metadata = createPageMetadata({
  title: "The Hidden Job of Leadership Is Looking Calmer Than You Feel",
  description: "A reflection on emotional control, executive communication and absorbing enough pressure that a team can still think.",
  path: "/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel",
  type: "article",
});

export default function ArticleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
