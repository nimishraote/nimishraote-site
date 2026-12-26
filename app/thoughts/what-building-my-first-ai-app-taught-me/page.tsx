import { ThoughtArticleLayout } from "../../../components/thought-article-layout";

export default function ArticleOnePage() {
  return (
    <ThoughtArticleLayout
      articleId="article-01"
      number="01"
      title="What Building My First AI App Taught Me"
      intro="With everything happening in AI, I wanted to understand firsthand how much the technology had evolved and what I could actually do with it. I had been using AI quite extensively, both at work and in my personal life, but I was curious to see if I could build an app from scratch and make it available for others to use. Could I really do that without a team of designers and engineers?"
    >
      <p>
        One of the things I have always enjoyed throughout my career is building something from scratch. At Ogilvy, I had the opportunity to help lead the development and launch of TimeWarnerCable.com, the first major technology project of that scale for the agency. What made it particularly interesting was that we were building a complex technology platform within an organization whose core business was advertising. There was a lot we had to figure out as we went along.
      </p>

      <p>
        Years later at TikTok, I found myself in a very different industry but in a somewhat similar situation. The business was growing rapidly across the world, and much of my role involved building teams, systems and an operating model that could support that growth. What I enjoyed most about both experiences was that there was no established playbook. We had to figure out a lot of it ourselves.
      </p>

      <p>
        Building an app on my own was obviously a very different undertaking, but it appealed to me for much the same reason.
      </p>

      <p>
        I decided to start with a problem that I could relate to. I spend a considerable amount of time reviewing data and business performance at work. I was curious to see how well AI could interpret a chart, identify something unusual in the data and suggest questions that someone reviewing the data should be asking. That is how InsightLens came about.
      </p>

      <p>
        Having started my career in technology, I was familiar with some of the underlying concepts. However, it had been years since I had been this involved in building a technology product. I now had to figure out how to manage code in GitHub, deploy the app using Vercel, integrate Supabase and connect it all to the OpenAI platform. Each time I figured something out, there seemed to be something else I needed to learn.
      </p>

      <p>
        One of my biggest learnings was that while AI can write a considerable amount of code for you, building a working product is a different matter. You still need to think through the architecture, understand how the various systems interact, make decisions about the user experience and figure out what has gone wrong when something does not work. Having a technology background certainly helped me, even if the technologies I was working with were quite different from the ones I had worked with earlier in my career.
      </p>

      <p>
        What surprised me more than anything was how much fun I was having. There is something very satisfying about working through a problem that you cannot initially figure out and eventually getting it to work. As my career evolved, I spent more time leading teams that built things and less time building things myself. I had forgotten how much I enjoyed that part of my earlier career.
      </p>

      <p>
        It also gave me a different perspective on what is becoming possible with AI. Think about how much time, money and technical expertise it would have taken an individual to build and launch even a relatively simple app a few years ago. The fact that I could do this in my spare time was quite remarkable to me.
      </p>

      <p>
        I came into this wanting to learn more about AI and ended up rediscovering something I had always enjoyed doing. I am already thinking about a few other apps I would like to build. Whether anyone ends up using them or not, I suspect I will have just as much fun building them.
      </p>
    </ThoughtArticleLayout>
  );
}