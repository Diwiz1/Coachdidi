// Coach Diddi's signature programmes, from her own event pages.

export type Programme = {
  slug: string;
  name: string;
  kicker: string; // who it's for
  summary: string;
  detail: string[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  /** Brand colour for tags and buttons: red or deep green (both pass 4.5:1 with white). */
  accent: "var(--color-claret)" | "var(--color-navy)";
  cta: { label: string; href: string };
};

export const programmes: Programme[] = [
  {
    slug: "mind-mastery-trilogy",
    name: "Mind Mastery Trilogy",
    kicker: "For individuals ready for lasting change",
    summary: "A three-part journey: Mind Mastery to understand your mind, Grow to unlock your potential, and Shift to make change that lasts.",
    detail: ["Part 1: Mind Mastery", "Part 2: Grow", "Part 3: Shift"],
    image: "/img/hero-session.webp",
    imageAlt: "Coach Diddi leading a workshop, gesturing as she speaks to participants around a conference table",
    accent: "var(--color-claret)",
    cta: { label: "Join the next intake", href: "/book?type=group" },
  },
  {
    slug: "grow",
    name: "GROW with Coach Diddi",
    kicker: "Personal and professional growth",
    summary: "Goal setting, self-discovery and continuous development using the GROW coaching model: Goal, Reality, Options and Way forward.",
    detail: ["Goal-oriented", "Reflective", "Options-driven", "Action-focused"],
    image: "/img/programmes/grow.webp",
    imageAlt: "GROW with Coach Diddi poster: Coach Diddi in a pink hijab beside her quote on the two reasons people change",
    accent: "var(--color-navy)",
    cta: { label: "Join the next intake", href: "/book?type=group" },
  },
  {
    slug: "incredible-me",
    name: "Incredible Me",
    kicker: "For teenage girls",
    summary: "A two-day intensive on body image, self-esteem, boundaries and mental health, using CBT and NLP in a safe, supportive space.",
    detail: ["Workbooks to take home", "Incredible Me merchandise", "Completion certificate"],
    image: "/img/programmes/incredible-me.webp",
    imageAlt: "Incredible Me flyer for 14–15 July 2025: Coach Diddi with the programme workbook, T-shirt and tote bag for teenage girls",
    accent: "var(--color-claret)",
    cta: { label: "Register interest", href: "/contact" },
  },
  {
    slug: "breathe-summit",
    name: "BREATHE Summit",
    kicker: "Annual emotional wellness summit, since 2022",
    summary: "Coach Diddi's annual summit for leaders and teams. Each year takes on the pressure people are facing at work and at home.",
    detail: [
      "2025: Leading with Emotional Intelligence",
      "2024: Employee Wellness, Thriving Amidst Economic Challenges",
      "2023: Taking Responsibility",
      "2022: Overcoming Life's Challenges, Adversity and Crisis",
    ],
    image: "/img/programmes/breathe-2025.webp",
    imageAlt: "BREATHE Summit 2025 poster: Coach Diddi pointing to the theme Leading With Emotional Intelligence, November 2025",
    accent: "var(--color-navy)",
    cta: { label: "Register interest", href: "/contact" },
  },
  {
    slug: "teacher-wellness",
    name: "Teacher Wellness Conference",
    kicker: "For educators and schools",
    summary: "Teacher mind management: building emotional and economic resilience for better teaching and learning.",
    detail: ["Stress and resilience tools", "Expert-led workshops", "A community of educators"],
    image: "/img/programmes/teacher-wellness.webp",
    imageAlt: "Teacher Wellness Conference poster, September 2024: three smiling educators and the theme Teacher Mind Management",
    accent: "var(--color-claret)",
    cta: { label: "Bring it to your organisation", href: "/book?type=organisation" },
  },
  {
    slug: "unmasking-hidden-abuses",
    name: "Unmasking Hidden Abuses",
    kicker: "Symposium for career women",
    summary: "Awareness, advocacy and action on the hidden abuses women face at work: gaslighting, microaggressions, financial control and more.",
    detail: ["Expert-led sessions", "Interactive workshops", "A support network"],
    image: "/img/perm-secs.webp",
    imageAlt: "Coach Diddi standing at the front of a training room, presenting to seated professionals",
    accent: "var(--color-navy)",
    cta: { label: "Bring it to your organisation", href: "/book?type=organisation" },
  },
  {
    slug: "unhushed",
    name: "Unhushed Conversations",
    kicker: "Free, live every Wednesday",
    summary: "Real, raw conversations about women's mental health on Instagram Live, every Wednesday from 7 to 8pm.",
    detail: ["Instagram Live", "Wednesdays, 7–8pm WAT"],
    image: "/img/portrait-pink.webp",
    imageAlt: "Coach Diddi, host of Unhushed Conversations, in a pink hijab with her hand at her chin",
    accent: "var(--color-claret)",
    cta: { label: "Follow @coachdiddi", href: "https://www.instagram.com/coachdiddi/" },
  },
];

// Organisations that partnered with or hosted Coach Diddi's work,
// as shown on her event pages. Add more logos here.
export const partners = [
  { name: "Federal Ministry of Women Affairs", logo: "/img/logos/women-affairs.webp" },
  { name: "Nigeria Police", logo: "/img/logos/nigeria-police.webp" },
  { name: "Nigerian Television Authority", logo: "/img/logos/nta.webp" },
  { name: "Medical Women's Association of Nigeria", logo: "/img/logos/mwan.png" },
  { name: "Pathfinder", logo: "/img/logos/pathfinder.png" },
  { name: "Cerca Africa", logo: "/img/logos/cerca.webp" },
  { name: "Meethaq Hotels", logo: "/img/logos/meethaq.webp" },
  { name: "Salamatu Farouq Consulting", logo: "/img/logos/sfr.webp" },
];
