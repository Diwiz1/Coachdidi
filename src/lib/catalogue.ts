// Coach Diddi's full programme catalogue, taken from her programme posters
// (Awesome Valley Consult / Coaching with Diddi). Edit here to add or change one.

export const catalogueCategories = ["Workplace & leadership", "Women & community", "Health sector", "Growth & youth"] as const;
export type CatalogueCategory = (typeof catalogueCategories)[number];

export type CatalogueItem = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  includes?: string[];
  category: CatalogueCategory;
  poster: string;
  /** Short label shown on the card, e.g. "2-day training". */
  format?: string;
};

const p = (n: string) => `/img/programmes/catalogue/${n}.webp`;

export const catalogue: CatalogueItem[] = [
  {
    slug: "mind-mastery",
    name: "Mind Mastery",
    tagline: "Managing self. Communicating better. Performing better.",
    summary: "An applied NLP-based programme for workplace performance, communication and well-being.",
    includes: ["Participant workbook", "Applied NLP tools"],
    category: "Workplace & leadership",
    poster: p("mind-mastery"),
  },
  {
    slug: "thrive-together",
    name: "Thrive Together",
    tagline: "Well-being, integrity and loyalty at work.",
    summary:
      "An interactive two-day training that builds mental well-being, integrity, organisational values and loyalty. Designed for all staff levels, with practical strategies, engaging activities and self-reflection.",
    includes: ["Training and coaching programme", "Workbook", "Coaching cards"],
    category: "Workplace & leadership",
    poster: p("thrive-together"),
    format: "2-day training",
  },
  {
    slug: "team-management",
    name: "Team Management",
    tagline: "Balancing power, dynamics and conflict resolution.",
    summary:
      "An interactive training with coaching cards that helps teams improve communication, leadership, accountability and collaboration through guided reflection and action-based prompts.",
    includes: ["Training workbook", "Coaching cards", "DISC-informed"],
    category: "Workplace & leadership",
    poster: p("team-management"),
  },
  {
    slug: "managers-advantage",
    name: "The Manager's Advantage™",
    tagline: "Managing minds. Leading people.",
    summary: "Intentional leadership for middle managers: how to lead yourself and your team with clarity under pressure.",
    category: "Workplace & leadership",
    poster: p("managers-advantage"),
  },
  {
    slug: "state-advantage",
    name: "The State Advantage™",
    tagline: "The psychology of high performance in a high-pressure world.",
    summary: "A high-performance, mental fitness and state-management framework. Level Two focuses on the psychology of performance and influence.",
    includes: ["Level One", "Level Two"],
    category: "Workplace & leadership",
    poster: p("state-advantage"),
  },
  {
    slug: "boardroom-intelligence",
    name: "Boardroom Intelligence™",
    tagline: "Mind, bias and decision-making in corporate governance.",
    summary: "Strengthen governance by strengthening the minds behind the decisions: bias, judgement and decision-making for boards and executives.",
    category: "Workplace & leadership",
    poster: p("boardroom-intelligence"),
  },
  {
    slug: "inner-architecture",
    name: "Inner Architecture of Leadership",
    tagline: "Leading from the inside out.",
    summary: "A leadership programme on the inner foundations of good leadership: self-awareness, values and emotional intelligence.",
    category: "Workplace & leadership",
    poster: p("inner-architecture"),
  },
  {
    slug: "mindful-resolution",
    name: "Mindful Resolution",
    tagline: "Integrating NLP and mental wellness for workplace harmony.",
    summary: "Practical skills for workplace conflict, combining mind, language and well-being.",
    category: "Workplace & leadership",
    poster: p("mindful-resolution"),
  },
  {
    slug: "mind-management-performance",
    name: "Mind Management for Performance & Well-Being",
    tagline: "A mental resilience and self-leadership programme.",
    summary: "Built on her Mind Management Framework: mindset, emotional intelligence, NLP, CBT and resilience.",
    category: "Workplace & leadership",
    poster: p("mind-management-performance"),
  },
  {
    slug: "healing-journey",
    name: "The Healing Journey of a Broken Woman",
    tagline: "From pain to purpose.",
    summary:
      "A six-week online course with practical tools, personal reflection and empowering exercises to build resilience, release blame and embrace a life of fulfilment.",
    includes: ["Six-week online course", "Book", "Workbook", "Journal", "Coaching cards", "Affirmation cards"],
    category: "Women & community",
    poster: p("healing-journey"),
    format: "6-week online course",
  },
  {
    slug: "unmasking-hidden-abuses",
    name: "Unmasking Hidden Abuses",
    tagline: "Awareness, advocacy and action.",
    summary: "Empowering career women aged 25–50 to identify and overcome hidden abuses.",
    includes: ["Interactive symposium", "Workbook", "Coaching cards"],
    category: "Women & community",
    poster: p("unmasking-hidden-abuses"),
    format: "Symposium",
  },
  {
    slug: "gbv-mind-management",
    name: "Mind Management in Gender-Based Violence",
    tagline: "Strengthening minds, healing hearts.",
    summary:
      "Practical tools to manage emotions, rebuild resilience and support recovery from GBV, through emotional regulation, mindset shifts and supportive connections.",
    includes: ["Interactive session", "Workbook", "Coaching cards"],
    category: "Women & community",
    poster: p("gbv-mind-management"),
  },
  {
    slug: "unhushed",
    name: "Unhushed Conversations",
    tagline: "Breaking the silence.",
    summary: "Real, honest conversations about women's mental health, live every Wednesday on Instagram.",
    category: "Women & community",
    poster: p("unhushed"),
    format: "Weekly, Instagram Live",
  },
  {
    slug: "resilient-health-workers",
    name: "Building Resilient Health Workers",
    tagline: "Heal minds, restore hope, transform lives.",
    summary: "Supporting health workers' own mental health, and their work on trauma recovery in vulnerable populations.",
    category: "Health sector",
    poster: p("resilient-health-workers"),
  },
  {
    slug: "holistic-care",
    name: "Holistic Care",
    tagline: "Healthy minds, healthy choices.",
    summary: "Integrating mental health into sexual and reproductive health care: a guide to bridging minds and bodies.",
    includes: ["Guide", "Coaching cards"],
    category: "Health sector",
    poster: p("holistic-care"),
  },
  {
    slug: "mind-mastery-trilogy",
    name: "The Mind Mastery Trilogy",
    tagline: "Understand your mind. Unlock your potential. Make change that lasts.",
    summary:
      "Her signature three-part coaching journey for individuals: Mind Mastery to understand how your thoughts, emotions and habits connect; Grow to unlock your potential; and Shift to turn insight into a new way of living.",
    includes: ["Part 1: Mind Mastery", "Part 2: Grow", "Part 3: Shift"],
    category: "Growth & youth",
    poster: "/img/hero-session.webp",
    format: "3-part journey",
  },
  {
    slug: "grow",
    name: "GROW with Coach Diddi",
    tagline: "Unlock your full potential.",
    summary: "An executive group coaching programme built on the GROW model, to transform your personal and professional life.",
    includes: ["Workbook, Levels One and Two", "Coaching question cards"],
    category: "Growth & youth",
    poster: p("grow"),
    format: "Executive group coaching",
  },
  {
    slug: "incredible-me",
    name: "Incredible Me",
    tagline: "A teenage girls' guide to body image, self-esteem, boundaries and mental health.",
    summary: "A programme for teenage girls, with a book, coaching cards and a two-day experience.",
    includes: ["Book", "Coaching cards", "Merchandise"],
    category: "Growth & youth",
    poster: p("incredible-me"),
    format: "For teenage girls",
  },
];
