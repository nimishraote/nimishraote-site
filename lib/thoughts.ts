export type Thought = {
  number: string;
  title: string;
  excerpt: string;
  href: string;
  searchTitle: string;
  searchDescription: string;
  datePublished?: string;
  dateModified?: string;
  images?: string[];
};

export const thoughts: Thought[] = [
  {
    number: "01",
    title: "What Building My First AI App Taught Me",
    excerpt:
      "A reflection on building InsightLens, waking up old technical muscles, and learning by doing.",
    href: "/thoughts/what-building-my-first-ai-app-taught-me",
    searchTitle: "Building My First AI App: Lessons From InsightLens",
    searchDescription: "What building InsightLens from scratch taught Nimish Raote about AI, product development, technology and learning by doing.",
  },
  {
    number: "02",
    title: "Why Building Small Things Still Matters, Even for Leaders",
    excerpt: "Why leaders should stay close to making, not just directing.",
    href: "/thoughts/why-building-small-things-still-matters-even-for-leaders",
    searchTitle: "Why Hands-On Building Makes Leaders Better",
    searchDescription: "Nimish Raote on how hands-on building, curiosity, execution and iteration sharpen judgment and improve senior leadership.",
  },
  {
    number: "03",
    title: "The Hidden Job of Leadership Is Looking Calmer Than You Feel",
    excerpt:
      "On emotional control, fluent executive language, and keeping the room from getting worse.",
    href: "/thoughts/the-hidden-job-of-leadership-is-looking-calmer-than-you-feel",
    searchTitle: "Staying Calm Under Pressure: A Hidden Job of Leadership",
    searchDescription: "A firsthand reflection on managing pressure, emotional control and executive communication so teams can think clearly.",
  },
  {
    number: "04",
    title: "What I Am Taking With Me From TikTok to Fanatics",
    excerpt:
      "Reflections on leaving TikTok, what I am carrying forward, and the opportunity ahead at Fanatics.",
    href: "/thoughts/treat-the-business-like-it-is-yours",
    searchTitle: "Leadership Lessons From TikTok to Fanatics",
    searchDescription: "Nimish Raote reflects on ownership, scaling teams, business operations and the lessons he is taking from TikTok to Fanatics.",
  },
  {
    number: "05",
    title: "How Travel Has Changed the Way I See the World",
    excerpt: "A personal reflection on travel, culture, and how experiencing the world has shaped my perspective on life.",
    href: "/thoughts/the-world-beyond-my-own",
    searchTitle: "How Travel Has Changed the Way I See the World",
    searchDescription: "A personal essay by Nimish Raote on travel, architecture, art, culture, empathy and gratitude, illustrated with his own travel photographs.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-28",
    images: ["/images/thoughts/the-world-beyond-my-own/cover.webp","/images/thoughts/the-world-beyond-my-own/china.webp","/images/thoughts/the-world-beyond-my-own/milan.webp","/images/thoughts/the-world-beyond-my-own/cordoba.webp","/images/thoughts/the-world-beyond-my-own/mandu.webp","/images/thoughts/the-world-beyond-my-own/morocco.webp","/images/thoughts/the-world-beyond-my-own/village.webp","/images/thoughts/the-world-beyond-my-own/iceland.webp","/images/thoughts/the-world-beyond-my-own/night.webp","/images/thoughts/the-world-beyond-my-own/japan.webp","/images/thoughts/the-world-beyond-my-own/boat.webp"],
  },
  {
    number: "06",
    title: "How I Approach Problems",
    excerpt: "A personal reflection on how I make sense of problems, the limitations of my approach and what we can learn by understanding how we think.",
    href: "/thoughts/how-i-approach-problems",
    searchTitle: "How I Approach Problems: Understanding How We Think",
    searchDescription: "Nimish Raote reflects on understanding root causes, connecting the pieces of complex problems, execution, and recognizing our own strengths and blind spots.",
    datePublished: "2026-12-28",
  },
  {
    number: "07",
    title: "My First and Only Scooter",
    excerpt: "Memories of my college days, my black LML Vespa Select and the trust my parents placed in me.",
    href: "/thoughts/my-first-and-only-scooter",
    searchTitle: "My First and Only Scooter: Memories of an LML Vespa Select",
    searchDescription: "Nimish Raote remembers his first scooter, a black LML Vespa Select, and reflects on independence, parental trust and memories of college in India.",
    datePublished: "2026-12-28",
    images: ["/images/thoughts/my-first-and-only-scooter/vespa-select.webp"],
  },
];
