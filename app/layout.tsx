import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AudienceAnalytics from "../components/audience-analytics";
import SiteAnalytics from "../components/site-analytics";
import { HOME_DESCRIPTION, HOME_TITLE } from "../lib/site-seo";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://nimishraote.com"),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  authors: [{ name: "Nimish Raote", url: "https://nimishraote.com" }],
  creator: "Nimish Raote",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <SiteAnalytics />
        <AudienceAnalytics />
      </body>
    </html>
  );
}
