import Image from "next/image";
import Link from "next/link";
import { thoughts } from "../lib/thoughts";

const secondaryApps = [
  {
    name: "MoneyWise",
    description:
      "I built MoneyWise to help young adults learn about personal finance, something I wish more schools taught. It covers the basics of budgeting, saving, investing, credit and making informed financial decisions.",
    liveHref: "https://moneywise.nimishraote.com/",
  },
  {
    name: "InsightLens",
    description:
      "I spend a lot of time reviewing data at work. I built InsightLens to explore how AI can help interpret charts and graphs, identify trends and anomalies, and suggest questions that are worth asking when reviewing data.",
    liveHref: "https://insightlens.nimishraote.com/",
  },
  {
    name: "You Are the COO",
    description:
      "Having spent much of my career in business leadership roles, I wanted to build a simulation that gives people a sense of what it takes to run a business. You step into the role of a COO and make decisions that require you to balance business performance, financial priorities and the needs of your team.",
    liveHref: "https://coo.nimishraote.com/",
  },
];

const homepageExcerpts: Record<string, string> = {
  "/thoughts/the-world-beyond-my-own": "Why I enjoy travelling, what fascinates me about different cultures and how seeing more of the world has changed the way I look at my own life.",
  "/thoughts/treat-the-business-like-it-is-yours": "As I move from TikTok to Fanatics, I look back at some of the experiences, people and lessons that have shaped the way I lead teams and run businesses.",
  "/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel": "There are plenty of situations at work where I feel as frustrated or stressed as everyone else in the room. Over the years, I have learned how much a leader's reaction can influence the way a team deals with a difficult situation."
};

const thoughtTeasers = thoughts.slice(-3).reverse().map((thought) => ({
  ...thought,
  excerpt: homepageExcerpts[thought.href] ?? thought.excerpt,
}));

const navItems = [
  { label: "About", href: "#about", external: false },
  { label: "Apps", href: "#apps", external: false },
  { label: "Thoughts", href: "/thoughts", external: true },
  { label: "Contact", href: "#contact", external: false },
];

export function SiteShell() {
  return (
    <main className="min-h-screen bg-[#120f1e] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1020]/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                Nimish Raote
              </div>
              <div className="site-meta-copy text-slate-300">
                Business leader and technology enthusiast
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200 sm:justify-end">
              {navItems.map((item) =>
                item.external ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center transition hover:text-white"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#0b1020]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.30),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.24),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(251,146,60,0.12),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.10),_transparent_22%)]" />
        <div className="absolute left-10 top-16 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute right-16 top-24 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-44 w-44 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-20">
          <div className="max-w-4xl">
            <div className="mb-4 inline-flex rounded-full border border-sky-400/30 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
              Products, ideas, and thoughts
            </div>

            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Things I build and things I think about.
            </h1>

            <p className="site-page-lede mt-6 max-w-3xl text-slate-300">
              Most of my career has been focused on building teams and running large businesses. Outside of work, I enjoy experimenting with technology, building my own apps and writing about things that interest me.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#apps"
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                View Apps
              </a>
              <a
                href="#about"
                className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                About Me
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative overflow-hidden border-t border-white/10 bg-[#171222]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.12),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.10),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.09),_transparent_24%),radial-gradient(circle_at_center,_rgba(244,114,182,0.07),_transparent_28%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-10 md:grid-cols-[0.78fr_1.22fr] md:items-start">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.22)] backdrop-blur">
              <div className="mx-auto max-w-[320px] overflow-hidden rounded-[1.5rem] ring-1 ring-amber-300/20">
                <Image
                  src="/nimish.jpg"
                  alt="Nimish Raote portrait"
                  width={700}
                  height={900}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                About
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                A little more about me
              </h2>

              <div className="site-body-copy mt-6 space-y-5 text-slate-300">
                <p>
                  I started my career at Microsoft, spent many years at Ogilvy and then worked at TikTok. I now work at Fanatics. Over the years, I have led global and regional teams, helped run multi-billion-dollar businesses and worked across strategy, sales, technology and business operations. Much of what I do involves scaling businesses, driving growth and making large, complex organizations operate more effectively.
                </p>

                <p>
                  Having started my career in technology, I have always enjoyed figuring out how things work. As my career evolved, I spent less time building technology myself. AI has given me an opportunity to get back to doing some of that. Most of the apps on this site came from a personal need or an idea that I wanted to try out. I have had a lot of fun building them and learning along the way.
                </p>

                <p>
                  Outside of work and technology, one of the things I enjoy most is travelling with my family. I have always been fascinated by architecture, history and how people live in different parts of the world. I enjoy visiting art galleries, experiencing local food and exploring the countryside when we travel. I grew up in India and now call Hoboken home, where I live with my wife, daughter and our cat Theo, who very much has his own personality. I also enjoy a good video game when I get some time to myself.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="apps"
        className="relative overflow-hidden border-t border-white/10 bg-[#140f20]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.14),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.12),_transparent_24%),radial-gradient(circle_at_center,_rgba(168,85,247,0.10),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(244,114,182,0.07),_transparent_22%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Apps
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Things I have built
            </h2>
            <p className="site-section-lede mt-5 text-slate-300">
              These are some of the apps I have built in my spare time. Feel free to try them out. I would love to hear what you think.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch">
            <article className="flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#07111f] shadow-[0_18px_70px_rgba(0,0,0,0.30)]">
              <a
                href="https://sports.nimishraote.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Sports HQ"
                className="group mx-4 mt-4 block sm:mx-5 sm:mt-5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-[#0b1020] ring-1 ring-white/10">
                <Image
                  src="/images/sports-hq-home.jpg"
                  alt="Sports HQ application with its league standings and sports navigation"
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="absolute inset-0 h-full w-full object-contain object-center transition group-hover:opacity-95"
                />
                </div>
              </a>
              <div className="flex w-full min-w-0 flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">
                    Flagship project
                  </span>
                  <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                    Live
                  </span>
                </div>
                <h3 className="mt-4 w-full text-3xl font-bold leading-[2.25rem] tracking-tight text-white">Sports HQ</h3>
                <p className="site-meta-copy mt-1 w-full text-slate-200">Your sports. One place.</p>
                <p className="site-card-copy mt-3 w-full text-slate-300">
                  I wanted one place where I could follow my favorite sports, teams and players without having to use multiple apps. Sports HQ brings together live scores, news, schedules, standings, AI insights and interactive sports games.
                </p>
                <div className="mt-auto w-full pt-6">
                  <a
                    href="https://sports.nimishraote.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                  >
                    Open Sports HQ
                  </a>
                </div>
              </div>
            </article>

            <article className="flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#07111f] shadow-[0_18px_70px_rgba(0,0,0,0.30)]">
              <a
                href="https://rabbitholes.nimishraote.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Explore Rabbit Holes"
                className="group mx-4 mt-4 block sm:mx-5 sm:mt-5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-[#0b1020] ring-1 ring-white/10">
                <Image
                  src="/images/rabbit-holes-discover.jpg"
                  alt="Rabbit Holes Discover page with a selection of articles across subjects"
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="absolute inset-0 h-full w-full object-contain object-center transition group-hover:opacity-95"
                />
                </div>
              </a>
              <div className="flex w-full min-w-0 flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">
                    Flagship project
                  </span>
                  <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                    Live
                  </span>
                </div>
                <h3 className="mt-4 w-full text-3xl font-bold leading-[2.25rem] tracking-tight text-white">Rabbit Holes</h3>
                <p className="site-meta-copy mt-1 w-full text-slate-200">Follow your curiosity.</p>
                <p className="site-card-copy mt-3 w-full text-slate-300">
                  One thing I look up often leads me to five others. Rabbit Holes explores trending Google searches in the US and around the world, explaining the stories behind them and recommending books, documentaries and podcasts.
                </p>
                <div className="mt-auto w-full pt-6">
                  <a
                    href="https://rabbitholes.nimishraote.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                  >
                    Explore Rabbit Holes
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {secondaryApps.map((app) => (
              <article
                key={app.name}
                className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#171222] shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
              >
                <a
                  href={app.liveHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group mx-4 mt-4 block sm:mx-5 sm:mt-5"
                  aria-label={`Open ${app.name}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-[#0b1020] ring-1 ring-white/10">
                    <iframe
                      src={app.liveHref}
                      title={`${app.name} app preview`}
                      loading="lazy"
                      tabIndex={-1}
                      aria-hidden="true"
                      sandbox="allow-scripts allow-same-origin"
                      className="pointer-events-none absolute left-0 top-0 border-0"
                      style={{
                        width: "300%",
                        height: "300%",
                        transform: "scale(0.333333)",
                        transformOrigin: "top left",
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 transition group-hover:bg-white/[0.02]" />
                  </div>
                </a>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-white">{app.name}</h3>
                  <p className="site-card-copy mt-2 text-slate-300">{app.description}</p>
                  <a
                    href={app.liveHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex self-start pt-4 text-sm font-semibold text-sky-200 transition hover:text-white"
                  >
                    Open app →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="thoughts"
        className="relative overflow-hidden border-t border-white/10 bg-[#1a1427]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.08),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.09),_transparent_28%),radial-gradient(circle_at_center,_rgba(236,72,153,0.07),_transparent_28%),radial-gradient(circle_at_top_left,_rgba(251,191,36,0.06),_transparent_20%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                Thoughts
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Some of my thoughts and experiences
              </h2>
              <p className="site-section-lede mt-5 text-slate-300">
                I enjoy writing about things I have experienced, things I have learned at work and topics that I find interesting. I hope to keep adding to this collection over time.
              </p>
            </div>

            <div>
              <Link
                href="/thoughts"
                className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                Read all thoughts
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {thoughtTeasers.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.20)] backdrop-blur transition hover:border-white/20 hover:bg-white/10"
              >
                <div className="text-sm font-semibold text-rose-300">{item.number}</div>
                <div className="mt-3 text-xl font-bold text-white">{item.title}</div>
                <p className="site-meta-copy mt-3 text-slate-300">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-[#0b1020]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.14),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.12),_transparent_22%),radial-gradient(circle_at_center,_rgba(244,114,182,0.08),_transparent_20%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Contact
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Say hello
            </h2>
            <p className="site-section-lede mt-5 text-slate-300">
              The easiest place to reach me is on LinkedIn.
            </p>

            <div className="mt-8">
              <a
                href="https://www.linkedin.com/in/nimish-raote-1342697"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}