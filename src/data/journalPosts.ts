export type JournalPost = {
  id: number;
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  slug: string;
  content: string[];
};

export const journalPosts: JournalPost[] = [
  {
    id: 1,
    title: "The beauty of everyday rituals",
    category: "Slow Living",
    date: "September 2026",
    description:
      "Why the small routines we repeat every day can shape the way a space feels.",
    image: "/products/verde-editorial.jpg",
    slug: "everyday-rituals",
    content: [
      "Everyday life is built from small repetitions. Morning coffee. Opening the curtains. Clearing a desk before starting work. Setting the table before dinner.",
      "These moments can seem ordinary because we experience them so often. But repetition gives them meaning. The objects around us become part of those rituals, quietly shaping how those moments feel.",
      "At VERDE, we think good objects should support these rituals rather than compete with them. A useful object can still have warmth, character, and a sense of permanence.",
    ],
  },
  {
    id: 2,
    title: "Objects that age with us",
    category: "Design",
    date: "September 2026",
    description:
      "A closer look at materials, texture, and why some objects become better through use.",
    image: "/products/verde-story.jpg",
    slug: "objects-that-age-with-us",
    content: [
      "Some objects are designed to look perfect when they are new. Others become more interesting as they are handled, moved, scratched, polished, and used.",
      "Wood develops a deeper tone. Ceramic gains subtle marks. Surfaces begin to tell stories about the people who live with them.",
      "We believe these changes are part of an object's identity. Instead of designing only for the first impression, VERDE looks for forms and materials that can remain meaningful over time.",
    ],
  },
  {
    id: 3,
    title: "Creating a quieter workspace",
    category: "Workspace",
    date: "September 2026",
    description:
      "A thoughtful approach to making room for focus without filling the desk with noise.",
    image: "/products/verde-desk.jpg",
    slug: "quieter-workspace",
    content: [
      "A workspace doesn't need more things to become more useful. Often, it needs fewer distractions and a clearer sense of what belongs there.",
      "Keeping only the objects you use regularly can make a desk feel calmer. Storage, organization, and simple forms can help create a surface that supports concentration.",
      "The goal isn't perfection. It is creating an environment that makes it easier to begin, focus, and return to the work that matters.",
    ],
  },
];