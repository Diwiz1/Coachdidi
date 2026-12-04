// Coach Diddi's articles ("My Mind and Me").
//
// `summary` and `takeaways` are short introductions written for this site.
// To publish an article in full here, paste her text into `body`
// (one string per paragraph). When `body` is empty, the article page shows
// the introduction and links to the original post.

export type Article = {
  slug: string;
  title: string;
  date: string; // ISO date
  topic: Topic;
  minutes: number;
  cover: string;
  coverAlt: string;
  summary: string;
  pullQuote: string;
  takeaways: string[];
  body: string[];
  source: string;
};

export const topics = ["Mindset", "Self-acceptance", "Women's wellbeing", "My story"] as const;
export type Topic = (typeof topics)[number];

export const articles: Article[] = [
  {
    slug: "finding-clarity-in-the-fog",
    title: "Finding clarity in the fog",
    date: "2025-01-14",
    topic: "Mindset",
    minutes: 2,
    cover: "/img/articles/clarity.webp",
    coverAlt: "Pine forest disappearing into thick morning fog",
    summary:
      "Why no one can hand you clarity, and why staying in a familiar fog keeps you stuck. Coach Diddi on the difference between holding the lantern and walking the path yourself.",
    pullQuote: "You cannot force someone to see what they're not ready for.",
    takeaways: [
      "Clarity is personal. Others can light the way, but you take the step.",
      "A familiar fog can feel like home, even when it holds you back.",
      "Change starts the moment you decide staying stuck costs too much.",
    ],
    body: [],
    source: "https://www.coachingwithdiddi.com/blog/articles-2/finding-clarity-in-the-fog-7",
  },
  {
    slug: "radical-acceptance",
    title: "Radical acceptance",
    date: "2025-01-14",
    topic: "Self-acceptance",
    minutes: 2,
    cover: "/img/portrait-blue.webp",
    coverAlt: "Coach Diddi in a light blue hijab, smiling",
    summary:
      "On making peace with who you are, where you have been and where you are now, and why the meaning you give your past matters more than the past itself.",
    pullQuote: "You are not what has happened to you.",
    takeaways: [
      "Being through hard things does not make you a hard person.",
      "Notice how your story shows up in your routine, work and relationships.",
      "Blame and the victim role feel safe, but they keep you small.",
    ],
    body: [],
    source: "https://www.coachingwithdiddi.com/blog/articles-2/radical-acceptance-of-help-6",
  },
  {
    slug: "ageing-gracefully",
    title: "Ageing gracefully",
    date: "2025-01-02",
    topic: "Women's wellbeing",
    minutes: 3,
    cover: "/img/portrait-bw.webp",
    coverAlt: "Black and white portrait of Coach Diddi laughing",
    summary:
      "A question from her youngest daughter after morning prayer turns into a warm, funny reflection on turning forty-seven, letting go of old fears and loving every version of yourself.",
    pullQuote: "Ageing is a beautiful process.",
    takeaways: [
      "Fear of ageing is often fear of being left behind. Name it.",
      "Gratitude for the life you have built changes how the years feel.",
      "Every version of you has something to teach you.",
    ],
    body: [],
    source: "https://www.coachingwithdiddi.com/blog/articles-2/ageing-gracefully-5",
  },
  {
    slug: "how-i-became-coach-diddi",
    title: "How I became Coach Diddi",
    date: "2024-05-21",
    topic: "My story",
    minutes: 2,
    cover: "/img/articles/about.webp",
    coverAlt: "Coach Diddi in an orange and black ankara kimono with arms folded",
    summary:
      "Maimuna Ummi Abdullahi introduces herself and her column, My Mind and Me: honest writing on women's mental health, growth and everyday wellbeing, from a woman with her own share of issues.",
    pullQuote: "Everyday is a second chance to do better and be better.",
    takeaways: [
      "Practical wellness routines alongside deeper conversations.",
      "Written for women in business, work and everyday life.",
      "You don't have to be an expert on life to be an expert on your life.",
    ],
    body: [],
    source: "https://www.coachingwithdiddi.com/blog/our-blog-1/about-me-1",
  },
];

// Dates are only shown while the writing is recent. If the newest article is
// more than 6 months old, dates are hidden everywhere; otherwise they show as
// "Updated …". Evaluated when the site is built, so a redeploy refreshes it.
// TODO: when Coach Diddi publishes a new post, add it to the TOP of `articles`
// with today's date. Dates will reappear automatically on the next deploy.
const FRESH_FOR_DAYS = 183;
const newest = Math.max(...articles.map((a) => Date.parse(a.date)));
export const showArticleDates = Date.now() - newest < FRESH_FOR_DAYS * 86_400_000;

/** "Updated 14 January 2025, 2 min read" or just "2 min read". */
export function articleMeta(a: Article) {
  return showArticleDates ? `Updated ${formatDate(a.date)}, ${a.minutes} min read` : `${a.minutes} min read`;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
