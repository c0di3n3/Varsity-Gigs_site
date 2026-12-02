import type { Category, Gig } from "@/types";

// These are EXAMPLES of the kind of work the pilot is aiming for, not live gigs.
// To add or change a listing, edit the GIGS array. To add a category, add it to
// CATEGORIES and use its "id" as the "category" of a gig.
export const CATEGORIES: Category[] = [
  { id: "events", label: "Events" },
  { id: "tutoring", label: "Tutoring" },
  { id: "promotions", label: "Promotions" },
  { id: "admin", label: "Admin" },
  { id: "creative", label: "Creative" },
  { id: "hospitality", label: "Hospitality" },
];

export const GIGS: Gig[] = [
  {
    title: "Event registration desk helper",
    category: "events",
    where: "On site, at the venue",
    time: "One day, about 6 hours",
    description:
      "Welcome guests, check names against a list and hand out name tags at a conference or campus event.",
  },
  {
    title: "Event set-up and pack-down crew",
    category: "events",
    where: "On site, at the venue",
    time: "One evening or one morning",
    description:
      "Help set out chairs, tables and signage before an event, and pack everything away afterwards.",
  },
  {
    title: "Grade 10 maths tutor",
    category: "tutoring",
    where: "In person or online",
    time: "2 hours a week",
    description:
      "Work through homework and exam practice with a high school learner, at a regular weekly time.",
  },
  {
    title: "First-year study group leader",
    category: "tutoring",
    where: "On campus",
    time: "One session a week during term",
    description:
      "Run a small revision group for a first-year module you have already passed well.",
  },
  {
    title: "Campus flyer and sampling team",
    category: "promotions",
    where: "On campus",
    time: "Half a day",
    description:
      "Hand out flyers or samples and tell other students about a product or event.",
  },
  {
    title: "Brand ambassador at a market day",
    category: "promotions",
    where: "On site, at the stall",
    time: "One weekend day",
    description:
      "Stand at a stall, chat to visitors and answer simple questions about what is on offer.",
  },
  {
    title: "Data capturing",
    category: "admin",
    where: "Remote",
    time: "5 to 10 hours, flexible",
    description:
      "Type information from forms or scanned pages into a spreadsheet, carefully and accurately.",
  },
  {
    title: "Front desk cover for a small office",
    category: "admin",
    where: "On site",
    time: "A few weekday afternoons",
    description:
      "Answer the phone, greet visitors and help with filing while regular staff are away.",
  },
  {
    title: "Social media content helper",
    category: "creative",
    where: "Remote",
    time: "A few hours a week",
    description:
      "Draft posts and simple graphics for a small business or a student society.",
  },
  {
    title: "Event photographer",
    category: "creative",
    where: "On site, at the event",
    time: "One evening plus editing time",
    description:
      "Take and lightly edit photos at a society function or small business launch. Own camera needed.",
  },
  {
    title: "Waiter for a private function",
    category: "hospitality",
    where: "On site, at the venue",
    time: "One evening",
    description:
      "Serve food and drinks and help clear tables at a dinner or year-end function.",
  },
  {
    title: "Coffee cart assistant",
    category: "hospitality",
    where: "On site",
    time: "Weekend mornings",
    description:
      "Take orders, handle payments and keep the cart tidy. Barista training is a bonus, not a must.",
  },
];

export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label])
);
