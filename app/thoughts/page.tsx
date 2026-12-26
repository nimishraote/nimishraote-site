import Link from "next/link";

import { thoughts } from "../../lib/thoughts";
import { thoughtsStructuredData } from "../../lib/site-seo";
import { JsonLd } from "../../components/json-ld";

const landingExcerpts: Record<string, string> = {
  "/thoughts/what-building-my-first-ai-app-taught-me": "I wanted to see if I could build and launch an app myself using AI. Here is what I learned about the technology, the process and my own ability to build things again.",
  "/thoughts/why-building-small-things-still-matters-even-for-leaders": "As we become more senior in our careers, we tend to get further away from the actual work. I share why I think it is important for leaders to occasionally get into the details and experience firsthand what it takes to get things done.",
  "/thoughts/the-world-beyond-my-own": "Why I enjoy travelling, what fascinates me about different cultures and how seeing more of the world has changed the way I look at my own life.",
  "/thoughts/treat-the-business-like-it-is-yours": "As I move from TikTok to Fanatics, I look back at some of the experiences, people and lessons that have shaped the way I lead teams and run businesses.",
  "/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel": "There are plenty of situations at work where I feel as frustrated or stressed as everyone else in the room. Over the years, I have learned how much a leader's reaction can influence the way a team deals with a difficult situation."
};

export default function ThoughtsPage() {
  return (
    <main className="min-h-screen bg-[#120f1e] text-slate-100">
      <JsonLd data={thoughtsStructuredData()} />
      <header className="border-b border-white/10 bg-[#0b1020]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link
            href="/"
            className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent"
          >
            Nimish Raote
          </Link>

          <Link
            href="/"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <section className="site-pattern-hero relative overflow-hidden">
        <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 sm:pt-20">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-full border border-amber-300/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
              Thoughts
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Some of my thoughts and experiences
            </h1>
            <p className="site-page-lede mt-6 max-w-3xl text-slate-300">
              I write about my experiences at work, my interest in technology, my travels and occasionally other topics that get me thinking.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[#171222]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.12),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.10),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.09),_transparent_24%),radial-gradient(circle_at_center,_rgba(244,114,182,0.07),_transparent_28%)]" />
        <div className="relative mx-auto max-w-5xl px-5 py-16">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/4 shadow-[0_10px_40px_rgba(0,0,0,0.24)] backdrop-blur">
            <div className="divide-y divide-white/10">
              {thoughts.map((thought) => (
                <Link
                  key={thought.number}
                  href={thought.href}
                  className="group block px-6 py-7 transition hover:bg-white/5 sm:px-8"
                >
                  <div className="grid gap-4 sm:grid-cols-[64px_1fr] sm:gap-6">
                    <div className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">
                      {thought.number}
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-white transition group-hover:text-sky-200 sm:text-3xl">
                        {thought.title}
                      </h2>
                      <p className="site-card-copy mt-3 max-w-3xl text-slate-300">
                        {landingExcerpts[thought.href] ?? thought.excerpt}
                      </p>
                      <div className="mt-4 text-sm font-semibold text-amber-300">
                        Read article
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
