import Link from "next/link";
import { ReactNode } from "react";

import { ReactionBar } from "./reaction-bar";
import { thoughts } from "../lib/thoughts";
import { articleStructuredData } from "../lib/site-seo";
import { JsonLd } from "./json-ld";

type ThoughtArticleLayoutProps = {
  articleId: string;
  number: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export function ThoughtArticleLayout({
  articleId,
  number,
  title,
  intro,
  children,
}: ThoughtArticleLayoutProps) {
  return (
    <main className="min-h-screen bg-[#120f1e] text-slate-100">
      <JsonLd data={articleStructuredData(number)} />
      <header className="border-b border-white/10 bg-[#0b1020]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link
            href="/"
            className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent"
          >
            Nimish Raote
          </Link>

          <Link
            href="/thoughts"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to Thoughts
          </Link>
        </div>
      </header>

      <section className="site-article-hero relative overflow-hidden">
        <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 sm:pt-20">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-full border border-amber-300/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
              Article {number}
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="site-page-lede mt-6 max-w-3xl text-slate-300">{intro}</p>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10 bg-[#171222]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.12),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.10),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.09),_transparent_24%),radial-gradient(circle_at_center,_rgba(244,114,182,0.07),_transparent_28%)]" />
        <div className="relative mx-auto grid max-w-4xl items-start gap-6 px-5 py-16 xl:max-w-[1184px] xl:grid-cols-[minmax(0,856px)_minmax(0,264px)]">
          <article className="min-w-0 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.24)] backdrop-blur sm:p-8">
            <div className="site-body-copy space-y-6 text-slate-300">{children}</div>
            <ReactionBar articleId={articleId} />
          </article>
          <aside className="min-w-0 self-start rounded-[1.5rem] border border-white/10 bg-[#211c2c] p-5 xl:sticky xl:top-6 xl:max-h-[calc(100dvh-3rem)] xl:overflow-y-auto">
            <nav aria-label="More Thoughts">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-rose-300">More Thoughts</h2>
              <ul className="mt-4 space-y-2">
                {thoughts.map((thought) => {
                  const current = thought.number === number;
                  return (
                    <li key={thought.number}>
                      <Link
                        href={thought.href}
                        aria-current={current ? "page" : undefined}
                        className={`grid grid-cols-[24px_minmax(0,1fr)] items-start gap-2 rounded-xl border px-3 py-3 text-sm leading-5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 ${current ? "border-amber-300/30 bg-amber-300/10 text-amber-100" : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"}`}
                      >
                        <span className={current ? "text-amber-300" : "text-slate-400"}>{thought.number}</span>
                        <span className="min-w-0 break-words">
                          {thought.title}
                          {current && <span className="mt-1 block text-xs font-normal text-amber-300">Currently reading</span>}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href="/thoughts" className="mt-4 block border-t border-white/10 pt-4 text-sm text-amber-300 hover:text-amber-200">
                View all articles
              </Link>
            </nav>
          </aside>
        </div>
      </section>
    </main>
  );
}
