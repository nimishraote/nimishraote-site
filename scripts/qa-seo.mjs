import fs from "node:fs";

let failed = 0;
const read = (path) => fs.readFileSync(path, "utf8");
const check = (name, condition) => {
  if (condition) console.log(`[SEO QA PASS] ${name}`);
  else {
    failed += 1;
    console.error(`[SEO QA FAIL] ${name}`);
  }
};

const layout = read("app/layout.tsx");
const seo = read("lib/site-seo.ts");
const sitemap = read("app/sitemap.ts");
const robots = read("app/robots.ts");

const routes = [
  ["/", "app/page.tsx"],
  ["/thoughts", "app/thoughts/layout.tsx"],
  ["/thoughts/what-building-my-first-ai-app-taught-me", "app/thoughts/what-building-my-first-ai-app-taught-me/layout.tsx"],
  ["/thoughts/why-building-small-things-still-matters-even-for-leaders", "app/thoughts/why-building-small-things-still-matters-even-for-leaders/layout.tsx"],
  ["/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel", "app/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel/layout.tsx"],
  ["/thoughts/treat-the-business-like-it-is-yours", "app/thoughts/treat-the-business-like-it-is-yours/layout.tsx"],
];

check("Canonical base is the production custom domain", layout.includes('metadataBase: new URL("https://nimishraote.com")'));
check("Shared SEO helper emits an explicit canonical", seo.includes("alternates: { canonical: url }"));
check("Shared SEO helper emits Open Graph URLs", seo.includes("openGraph") && seo.includes("url, siteName"));

for (const [path, file] of routes) {
  const source = read(file);
  check(`${path} declares page metadata`, source.includes("createPageMetadata"));
  check(`${path} declares its own canonical path`, source.includes(`path: "${path}"`));
  check(`${path} is present in sitemap source`, seo.includes(`"${path}"`));
}

check("Sitemap is generated from the canonical public route list", sitemap.includes("PUBLIC_PATHS.map") && sitemap.includes("SITE_URL"));
check("robots.txt allows public pages", robots.includes('allow: "/"'));
check("robots.txt keeps API routes out of search", robots.includes('disallow: "/api/"'));
check("robots.txt advertises the XML sitemap", robots.includes("/sitemap.xml"));

console.log(`[SEO QA] ${failed ? "FAILED" : "PASSED"} with ${failed} failure(s).`);
if (failed) process.exitCode = 1;
