import fs from "node:fs";
let failed = 0;
const read = (path) => fs.readFileSync(path, "utf8");
const check = (name, condition) => {
  if (condition) console.log(`[SEO QA PASS] ${name}`);
  else { failed += 1; console.error(`[SEO QA FAIL] ${name}`); }
};
const layout = read("app/layout.tsx"), seo = read("lib/site-seo.ts"), sitemap = read("app/sitemap.xml/route.ts"), robots = read("app/robots.ts"), catalog = read("lib/thoughts.ts");
const entries = [...catalog.matchAll(/number: "(\d+)",[\s\S]*?href: "([^"]+)"/g)];
const actualArticles = fs.readdirSync("app/thoughts", { withFileTypes: true }).filter(e => e.isDirectory() && fs.existsSync("app/thoughts/" + e.name + "/page.tsx"));
check("Canonical base is the production custom domain", layout.includes('metadataBase: new URL("https://nimishraote.com")'));
check("Shared metadata emits an explicit canonical", seo.includes("alternates: { canonical: url }"));
check("Shared SEO helper emits Open Graph URLs", seo.includes("openGraph") && seo.includes("url, siteName"));
check("Every article has a unique catalog entry", entries.length === actualArticles.length && new Set(entries.map(e => e[2])).size === entries.length);
check("Every article has a search title and description", (catalog.match(/searchTitle: "/g) || []).length === entries.length && (catalog.match(/searchDescription: "/g) || []).length === entries.length);
for (const [, number, route] of entries) {
  check(route + " uses catalog metadata", read("app" + route + "/layout.tsx").includes('createArticleMetadata("' + number + '")'));
  check(route + " has matching article number", read("app" + route + "/page.tsx").includes('number="' + number + '"'));
}
for (const [path, file] of [["/", "app/page.tsx"], ["/thoughts", "app/thoughts/layout.tsx"]]) {
  check(path + " declares metadata", read(file).includes("createPageMetadata") && read(file).includes('path: "' + path + '"'));
}
check("Person, ProfilePage and BlogPosting schema are defined", ["Person","ProfilePage","BlogPosting","WebSite"].every(type => seo.includes('"@type": "' + type + '"')));
check("Profile structured data is rendered on the homepage", read("app/page.tsx").includes("<JsonLd data={homeStructuredData()}"));
check("Article structured data is rendered by the shared layout", read("components/thought-article-layout.tsx").includes("<JsonLd data={articleStructuredData(number)}"));
check("LinkedIn profile links to the author entity", seo.includes("sameAs: [LINKEDIN_URL]"));
check("Sitemap is generated from the shared catalog", seo.includes("...thoughts.map") && sitemap.includes("PUBLIC_PATHS.map"));
check("Travel image sitemap entries refer to existing public images", [...catalog.matchAll(/"\/images\/[^"]+"/g)].every(m => fs.existsSync("public" + m[0].slice(1,-1))) && sitemap.includes("thought?.images?.map") && sitemap.includes("<image:loc>") && sitemap.includes("xmlns:image"));
check("Google can show large image previews", seo.includes('"max-image-preview": "large"'));
check("robots.txt allows public pages", robots.includes('allow: "/"'));
check("robots.txt keeps API routes out of search", robots.includes('disallow: "/api/"'));
check("robots.txt advertises the XML sitemap", robots.includes("/sitemap.xml"));
check("Article and index breadcrumbs are defined", seo.includes('"@type": "BreadcrumbList"') && seo.includes('name: thought.title, path: thought.href'));
check("Thoughts index renders collection structured data", read("app/thoughts/page.tsx").includes("<JsonLd data={thoughtsStructuredData()}"));
check("Sitemap XML is emitted explicitly", sitemap.includes('application/xml; charset=utf-8') && sitemap.includes('escapeXml') && !fs.existsSync("app/sitemap.ts"));
console.log(`[SEO QA] ${failed ? "FAILED" : "PASSED"} with ${failed} failure(s).`);
if (failed) process.exitCode = 1;
