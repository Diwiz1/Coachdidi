// All site content lives here so it can be edited in one place
// (or moved to a CMS later without touching the components).

export const contact = {
  phone: "+234 907 358 1180",
  phoneRaw: "2349073581180",
  email: "coachingwithdiddi@gmail.com",
  address: ["UYK Hexahub, Balanga Crescent", "Area 11, Garki, Abuja"],
  mapQuery: "Balanga Crescent, Area 11, Garki, Abuja",
  social: {
    instagram: "https://www.instagram.com/coachdiddi/",
    facebook: "https://www.facebook.com/p/Coach-Diddi-100083001691177/",
    x: "https://x.com/CoachDiddi",
    linkedin: "https://www.linkedin.com/in/maimuna-ummi-abdullahi-29259a260/",
    threads: "https://www.threads.com/@coachdiddi",
  },
};

export function whatsappLink(text: string) {
  return `https://wa.me/${contact.phoneRaw}?text=${encodeURIComponent(text)}`;
}

// Shown once on the homepage, in the "Logos + stats" section.
export const credentials = [
  { short: "Forbes", long: "Forbes Coaches Council, official member since 2023" },
  { short: "NLP", long: "NLP Master Practitioner" },
  { short: "MHFA", long: "Mental Health First Aider" },
  { short: "CMD", long: "CMD Certified Trainer" },
  { short: "105.5 FM", long: "Host of Mind Matters on 105.5 FM" },
];

// Homepage counters. The final values are rendered in the server HTML;
// the count-up animation is only a client-side enhancement.
// TODO: replace 50+ and 100+ with exact figures from Coach Diddi
// (they come from the "Impact" figures on her current About page).
export const stats = {
  organisations: { value: 50, suffix: "+", label: "organisations trained" },
  speaking: { value: 100, suffix: "+", label: "speaking engagements" },
  shows: { value: 2, suffix: "", label: "weekly shows, radio and Instagram" },
};
export const statList = Object.values(stats);

export type Service = {
  slug: string;
  title: string;
  short: string;
  body: string;
  points: string[];
  audience: string;
  whoFor: string;
  format: string;
  /** Starting price in naira. null = not confirmed yet (shown as "Fee on request"). */
  priceFrom: number | null;
  book: { type: "one-to-one" | "group" | "organisation" | "discovery"; label: string };
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "coaching",
    title: "Mind management coaching",
    short: "One-to-one and small-group sessions for your thoughts, emotions and everyday pressure.",
    body: "Personalised coaching that helps you understand how your mind works, loosen the beliefs that keep you stuck and build habits that hold up on hard days.",
    points: [
      "60-minute one-to-one sessions",
      "Small groups of 6 to 8 people",
      "A plan made for your goals, with check-ins between sessions",
    ],
    audience: "For individuals",
    whoFor: "Individuals and small groups",
    format: "1:1 or groups of 6–8, online or in Abuja, 60 min",
    priceFrom: null, // TODO: starting fee for a 60-min 1:1 session, in naira
    book: { type: "one-to-one", label: "Book coaching" },
    image: "/img/coaching-card.webp",
    imageAlt: "Coach Diddi in an orange and black ankara kimono, smiling, arms folded",
  },
  {
    slug: "training",
    title: "Training and facilitation",
    short: "Workshops for companies, government and schools on leadership, emotional intelligence and wellbeing.",
    body: "Practical, interactive sessions designed around your people. Coach Diddi has trained Permanent Secretaries, bank staff, teachers and community leaders.",
    points: [
      "Leadership and emotional intelligence",
      "Stress management and workplace wellbeing",
      "Mind management for gender-based violence support",
      "Teacher wellness and leadership retreats",
    ],
    audience: "For organisations",
    whoFor: "Companies, government bodies and schools",
    format: "In-house workshops, tailored to your team", // TODO: confirm typical length (half day / full day?)
    priceFrom: null, // TODO: starting fee per workshop, in naira
    book: { type: "organisation", label: "Plan a training" },
    image: "/img/hero-session.webp",
    imageAlt: "Coach Diddi facilitating a workshop around a conference table",
  },
  {
    slug: "speaking",
    title: "Speaking and community",
    short: "Keynotes, panels and outreach that start honest conversations about mental health.",
    body: "From conference stages to rural women's networks, Coach Diddi brings humour, heart and insight to every room.",
    points: [
      "Conference keynotes and panels",
      "BREATHE Resilience Summit and Network",
      "The Resilience Project for women",
    ],
    audience: "For events and communities",
    whoFor: "Conference, summit and community organisers",
    format: "Keynote, panel or facilitated workshop", // TODO: confirm usual keynote length
    priceFrom: null, // TODO: starting speaking fee, in naira
    book: { type: "organisation", label: "Request a speaker" },
    image: "/img/programmes/breathe-2024.webp",
    imageAlt: "BREATHE Summit 2024 poster with Coach Diddi as convener",
  },
];

export const trilogy = [
  {
    name: "Mind Mastery",
    line: "Understand your mind",
    body: "Learn how thoughts, emotions and habits connect, and where your patterns come from.",
  },
  {
    name: "Grow",
    line: "Unlock your potential",
    body: "Dig into personal development and intentional living, with tools you practise between sessions.",
  },
  {
    name: "Shift",
    line: "Make change that lasts",
    body: "Turn insight into a new way of living, and keep it going after the programme ends.",
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  /** Full name, when the client has agreed to be named. Otherwise initials are shown. */
  name?: string;
  initials: string;
  /** Role and/or organisation, e.g. "HR Manager, Example Bank". */
  role: string;
  /** Optional headshot (with permission). Falls back to initials. */
  photo?: string;
  /** Placeholder entries are only rendered in development, never in production. */
  draft?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "tb",
    quote:
      "Coach Diddi welcomed me warmly. In five minutes I realised the training was worth it. I would recommend it to all the staff at the bank. I am leaving a happier person than I came in. It is mind blowing. You are a gift to the world.",
    initials: "TB",
    role: "Corporate client, team-building training at a bank",
  },
  {
    id: "sm",
    quote:
      "Coach Diddi taught me how to relax, take time off, have ice cream, eat, just like she does, to feel happy with myself. Thank you so much for what you do. We need a retainership with Diddi for this.",
    initials: "SM",
    role: "Participant, stress management training",
  },
  {
    id: "ic",
    quote:
      "Coach Diddi is able to break down and simplify concepts, to see the problem differently in order to find the solution. I am starting to feel empowered.",
    initials: "IC",
    role: "One-to-one coaching client",
  },
  {
    id: "cl",
    quote:
      "The WAP workshop helps you manage life's challenges. It helps you refocus, re-strategise and deal with issues, knowing the ones you can handle and the ones you cannot change.",
    initials: "CL",
    role: "Participant, WAP workshop",
  },
  // TODO: replace with a real testimonial from an individual (non-corporate) coaching client, with their permission.
  {
    id: "todo-individual",
    quote: "TODO: Quote from an individual coaching client about what changed for them.",
    name: "TODO: Client name",
    initials: "TD",
    role: "TODO: e.g. Mind Mastery Trilogy participant",
    draft: true,
  },
  // TODO: replace with a real testimonial from an organisation (name, role and organisation, with permission).
  {
    id: "todo-organisation",
    quote: "TODO: Quote from an HR lead or executive about training Coach Diddi delivered for their team.",
    name: "TODO: Name",
    initials: "TD",
    role: "TODO: Role, Organisation",
    draft: true,
  },
];

export type EventItem = {
  id: string;
  title: string;
  summary: string;
  start?: string; // ISO date-time in Lagos time, e.g. "2025-07-14T10:00:00+01:00"
  end?: string;
  location: string;
  image?: string;
  tba?: boolean;
  past?: boolean; // a highlight with no exact date on record
  link?: string;
};

// One-off events. Past ones move to "Highlights" automatically by date.
export const events: EventItem[] = [
  {
    id: "breathe-summit",
    title: "BREATHE Emotional Wellness Summit 2027",
    summary: "The annual summit on emotional wellness in personal and professional life, held every November since 2022. Dates for the next edition will be announced here.",
    location: "Abuja",
    tba: true,
  },
  {
    id: "breathe-2026",
    title: "BREATHE Summit 2026: Workplace Psychology",
    summary:
      "People, Performance & Well-being. With H.E. the Ambassador of the State of Qatar as special guest of honour, and speakers from the National Hospital, the Central Bank of Nigeria, NNPC and two Federal Ministries.",
    start: "2026-11-07T09:00:00+01:00",
    end: "2026-11-07T16:00:00+01:00",
    location: "Transcorp Hilton Hotel, Abuja",
    image: "/img/events/breathe-2026-flyer.webp",
  },
  {
    id: "breathe-2025",
    title: "BREATHE Summit 2025",
    summary: "A full day of conversations on emotional intelligence and wellness for leaders and professionals.",
    past: true,
    location: "Abuja",
    image: "/img/events/breathe-2025-group.webp",
  },
  {
    id: "incredible-me",
    title: "Incredible Me",
    summary: "A teenage girls' guide to body image, self-esteem, boundaries and mental health.",
    start: "2025-07-14T10:00:00+01:00",
    end: "2025-07-15T16:00:00+01:00",
    location: "Abuja",
  },
  {
    id: "teacher-wellness",
    title: "Teacher Wellness Conference",
    summary: "A space for teachers to reflect, reset and look after their own wellbeing.",
    past: true,
    location: "Abuja",
    image: "/img/teacher-conf.webp",
  },
  {
    id: "perm-secs",
    title: "Leading with emotional intelligence",
    summary: "A session for Permanent Secretaries and the Accountant General of the Federation.",
    past: true,
    location: "Abuja",
    image: "/img/perm-secs.webp",
  },
  {
    id: "book-launch",
    title: "Launch of Diary of a Broken Woman",
    summary: "An evening of reflection, connection and healing at the official book launch.",
    past: true,
    location: "Abuja",
    image: "/img/book.webp",
  },
];

// Weekly shows. Days: 0 = Sunday … 6 = Saturday. Times are Lagos time (WAT).
export const shows = [
  {
    id: "radio",
    title: "Mind Matters",
    where: "105.5 FM",
    day: 2,
    start: [10, 15] as [number, number],
    end: [10, 30] as [number, number],
    blurb: "Practical insight on mental health, emotional growth and self-leadership.",
    link: undefined as string | undefined,
  },
  {
    id: "ig",
    title: "Unhushed Conversations",
    where: "Instagram Live",
    day: 3,
    start: [19, 0] as [number, number],
    end: [20, 0] as [number, number],
    blurb: "Real, raw conversations about women's mental health.",
    link: "https://www.instagram.com/coachdiddi/",
  },
];

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Adults" | "Parents & teachers" | "Children" | "Book";
  note?: string;
};

export const products: Product[] = [
  { id: "diary", name: "Diary of a Broken Woman", price: 15000, image: "/img/book-cutout.webp", category: "Book", note: "A guide to healing and reclaiming strength after life's deepest wounds. Out now." },
  { id: "emotional-intelligence", name: "Emotional Intelligence", price: 15000, image: "/img/shop/emotional-intelligence.jpg", category: "Adults", note: "60 cards to help you understand and manage your emotions." },
  { id: "mind-management", name: "Mind Management", price: 15000, image: "/img/shop/mind-management.jpg", category: "Adults" },
  { id: "stress-management", name: "Stress Management", price: 15000, image: "/img/shop/stress-management.jpg", category: "Adults" },
  { id: "growth-mindset", name: "Growth Mindset", price: 15000, image: "/img/shop/growth-mindset.jpg", category: "Adults" },
  { id: "leadership", name: "Leadership Skills", price: 15000, image: "/img/shop/leadership.jpg", category: "Adults" },
  { id: "anger-management", name: "Anger Management", price: 15000, image: "/img/shop/anger-management.jpg", category: "Adults" },
  { id: "work-life-balance", name: "Work-life Balance", price: 15000, image: "/img/shop/work-life-balance.jpg", category: "Adults" },
  { id: "self-care-women", name: "Self-Care Game Cards for Women", price: 15000, image: "/img/shop/self-care-women.jpg", category: "Adults" },
  { id: "self-help", name: "Self Help Coaching Cards", price: 15000, image: "/img/shop/self-help.jpg", category: "Adults" },
  { id: "breathe", name: "Breathe… Resilience Card Game", price: 15000, image: "/img/shop/breathe.jpg", category: "Adults" },
  { id: "rapport-building", name: "Rapport Building", price: 15000, image: "/img/shop/rapport-building.jpg", category: "Adults" },
  { id: "parent-child", name: "Effective Parent-Child Communication", price: 15000, image: "/img/shop/parent-child.jpg", category: "Parents & teachers" },
  { id: "teacher-rapport", name: "Teacher Rapport Building", price: 15000, image: "/img/shop/teacher-rapport.jpg", category: "Parents & teachers" },
  { id: "pupil-rapport", name: "Pupil Rapport Building", price: 15000, image: "/img/shop/pupil-rapport.jpg", category: "Children" },
  { id: "my-mind-and-me", name: "My Mind and Me", price: 15000, image: "/img/shop/my-mind-and-me.jpg", category: "Children" },
  { id: "stop-bullying", name: "Stop Bullying", price: 15000, image: "/img/shop/stop-bullying.jpg", category: "Children" },
];

export const sessionTypes = [
  {
    id: "discovery",
    name: "Discovery call",
    length: "15 minutes",
    minutes: 15,
    detail: "A short, free conversation to see if coaching is right for you.",
    price: "Free",
  },
  {
    id: "one-to-one",
    name: "One-to-one coaching",
    length: "60 minutes",
    minutes: 60,
    detail: "A full session focused on what is on your mind right now.",
    price: "Fee confirmed on booking",
  },
  {
    id: "group",
    name: "Group coaching",
    length: "90 minutes",
    minutes: 90,
    detail: "Join or bring a small group of 6 to 8 people.",
    price: "Fee confirmed on booking",
  },
  {
    id: "organisation",
    name: "Training or speaking enquiry",
    length: "30-minute planning call",
    minutes: 30,
    detail: "For companies, government bodies, schools and event organisers.",
    price: "Quote after the call",
  },
];

// Hours Coach Diddi offers sessions, Lagos time. Edit to match her calendar.
export const availability: Record<number, string[]> = {
  1: ["10:00", "12:00", "15:00", "17:00"],
  2: ["12:00", "15:00", "17:00"],
  3: ["10:00", "12:00", "15:00"],
  4: ["10:00", "12:00", "15:00", "17:00"],
  5: ["10:00", "14:30"],
  6: ["11:00", "13:00"],
};

/** Descriptive alt text for product photos. */
export function productAlt(p: Product) {
  if (p.category === "Book") return `Cover of ${p.name}, a book by Coach Diddi`;
  const who = { Adults: "for adults", "Parents & teachers": "for parents and teachers", Children: "for children" }[p.category];
  return `Box artwork for the ${p.name} coaching card deck by Coach Diddi, ${who}`;
}

export function naira(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}
