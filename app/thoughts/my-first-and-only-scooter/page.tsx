import Image from "next/image";
import { ThoughtArticleLayout } from "../../../components/thought-article-layout";

export default function ArticleSevenPage() {
  return (
    <ThoughtArticleLayout
      articleId="article-07"
      number="07"
      title="My First and Only Scooter"
      intro="In 1996, my parents got me a black LML Vespa Select. Even today, I am a little surprised that they agreed to get me a two-wheeler."
    >
      <figure className="mx-auto max-w-[400px]">
        <Image src="/images/thoughts/my-first-and-only-scooter/vespa-select.webp" alt="Side view of a dark LML Vespa Select scooter" width={400} height={299} unoptimized className="h-auto w-full rounded-xl" />
        <figcaption className="site-meta-copy mt-2 text-center text-slate-400">LML Vespa Select, the model I owned.</figcaption>
      </figure>

      <p>
        My parents were always concerned about accidents involving two-wheelers. But I was doing my undergraduate degree at the time, and my college was more than 10 miles from home. I think they realized that they did not have much of a choice. They were very clear, though, that they would not get me a motorcycle. I could have a scooter. I distinctly remember them telling me that they were putting their trust in me and that I should not speed. They also made me promise to wear a helmet every time I rode the scooter, without exception, at a time when wearing a helmet was not particularly common in India.
      </p>

      <p>
        The funny part was that the Vespa had a 150cc engine, while some of the most popular motorcycles in India at the time had 100cc engines. I saw no reason to debate this topic with my parents.
      </p>

      <p>
        I used that scooter for the next four years and absolutely loved it. I was very grateful to my parents for getting it for me and loved the independence it gave me. I was also quite thrilled by the speeds it was capable of reaching. How do I know what speeds it was capable of reaching? Well, hopefully my parents are not reading this!
      </p>

      <p>
        As a parent myself, I now understand their anxiety a lot better than I did back then. At the time, all I could think about was how excited I was to have my own scooter. I am not sure I would be quite as generous if my daughter asked me for a two-wheeler today.
      </p>

      <p>
        It is funny how certain things we owned when we were younger stay with us. I have owned many vehicles since then, but there is something about that black Vespa that still brings a smile to my face. I recently found myself looking up pictures of the exact model I had, and it brought back some wonderful memories of my college days.
      </p>

      <p>
        I would love to ride one again someday. Though I suspect my parents would have considerably less to worry about this time around.
      </p>
    </ThoughtArticleLayout>
  );
}
