export type BlogCategory =
  | "Product Thinking"
  | "AI & Automation"
  | "Web Development"
  | "Business Software";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  cover: string;
  publishedAt: string;
  relatedPostSlugs?: string[];
  content: BlogBlock[];
};

export function formatBlogPostDate(publishedAt: string) {
  const date = new Date(`${publishedAt}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getBlogPostReadTime(post: BlogPost) {
  const wordCount = post.content.reduce((total, block) => {
    const text = block.type === "list" ? block.items.join(" ") : block.text;
    return total + (text.match(/\S+/g)?.length ?? 0);
  }, 0);

  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Product Thinking",
  "AI & Automation",
  "Web Development",
  "Business Software",
];

// Add posts here. Set a cover and date; relatedPostSlugs is optional. Write with paragraph, heading, and list blocks.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "start-with-the-problem",
    title: "Start with the problem, not the feature list",
    excerpt:
      "A focused first release begins by understanding who has a problem, how they work today, and what a better outcome looks like.",
    category: "Product Thinking",
    cover: "/assets/imgs/pages/webp-images/hero__.png",
    publishedAt: "2026-12-18",
    relatedPostSlugs: ["design-around-real-workflows"],
    content: [
      {
        type: "paragraph",
        text: "A new software idea often arrives as a list of features. Before building that list, make the underlying problem clear. A specific problem gives the project a direction and makes it easier to decide what belongs in the first release.",
      },
      { type: "heading", text: "Map one real workflow" },
      {
        type: "paragraph",
        text: "Describe who is doing the work, what they are trying to finish, and where the current process slows them down. Keep the first pass grounded in an actual task rather than a broad goal like “make things easier.”",
      },
      {
        type: "list",
        items: [
          "Who experiences the problem most often?",
          "What steps do they take today?",
          "What is the smallest useful improvement?",
        ],
      },
      { type: "heading", text: "Choose a result to measure" },
      {
        type: "paragraph",
        text: "A useful first version should make one outcome easier to see. That might be fewer repeated steps, clearer information, or a more reliable handoff. Build around that result, learn from its use, and expand only when the next need is clear.",
      },
    ],
  },
  {
    slug: "where-ai-automation-fits",
    title: "Where AI automation fits in a business workflow",
    excerpt:
      "Use automation for repeatable steps and keep people involved where context, judgment, or trust matters.",
    category: "AI & Automation",
    cover: "/assets/imgs/pages/Image_for_Bento_1.webp",
    publishedAt: "2026-12-17",
    relatedPostSlugs: ["design-around-real-workflows"],
    content: [
      {
        type: "paragraph",
        text: "Automation works best when it removes friction from a process people already understand. Start by looking for repeated tasks with clear inputs and outputs, then decide whether a rule-based step or an AI-assisted step is appropriate.",
      },
      { type: "heading", text: "Keep the workflow visible" },
      {
        type: "paragraph",
        text: "A dependable workflow makes it clear what triggered an action, what happened, and what needs attention. This matters even more when a model can return an uncertain result or when a task affects a customer.",
      },
      {
        type: "list",
        items: [
          "Automate predictable handoffs and notifications.",
          "Review AI-generated results before high-impact actions.",
          "Log failures and provide a clear way to retry or escalate.",
        ],
      },
      {
        type: "paragraph",
        text: "The goal is not to automate every step. It is to give people more time for the work that benefits from their knowledge and judgment.",
      },
    ],
  },
  {
    slug: "make-the-next-step-obvious",
    title: "Make the next step obvious on a business website",
    excerpt:
      "A useful website quickly explains who it helps, what it offers, and how a visitor can move forward.",
    category: "Web Development",
    cover: "/assets/imgs/pages/webp-images/webxguard.webp",
    publishedAt: "2026-12-16",
    relatedPostSlugs: ["start-with-the-problem"],
    content: [
      {
        type: "paragraph",
        text: "Visitors should not have to guess whether a service is relevant to them. A clear page connects the audience, the offer, and the next action without making people search through unrelated details.",
      },
      { type: "heading", text: "Put clarity before decoration" },
      {
        type: "paragraph",
        text: "Start with a direct headline and supporting information that answers the questions a prospective customer is likely to have. Then make the primary action easy to find on both desktop and mobile.",
      },
      {
        type: "list",
        items: [
          "Say who the service is for.",
          "Explain the outcome in plain language.",
          "Use one primary call to action in the most important places.",
        ],
      },
      {
        type: "paragraph",
        text: "Good visual design supports that path. Consistent spacing, readable type, and responsive layouts make the information easier to use instead of competing with it.",
      },
    ],
  },
  {
    slug: "design-around-real-workflows",
    title: "Design business software around real workflows",
    excerpt:
      "Useful internal tools reflect how information moves through a team, not just how a database is organized.",
    category: "Business Software",
    cover: "/assets/imgs/pages/webp-images/nexora.webp",
    publishedAt: "2026-12-15",
    relatedPostSlugs: ["where-ai-automation-fits"],
    content: [
      {
        type: "paragraph",
        text: "Business software becomes easier to use when its screens follow the sequence of work. Begin with the people who use the tool and the decisions they need to make, then shape the interface around those tasks.",
      },
      { type: "heading", text: "Follow the information" },
      {
        type: "paragraph",
        text: "Trace how a record is created, reviewed, updated, and handed to someone else. This can reveal duplicate entry, missing context, or steps that are easy to overlook.",
      },
      {
        type: "list",
        items: [
          "Use familiar language for fields and actions.",
          "Show the status and next action for important records.",
          "Make common tasks quick without hiding less frequent options.",
        ],
      },
      {
        type: "paragraph",
        text: "A small prototype tested with real users can expose workflow gaps early. That feedback is more useful than adding features before the everyday process is clear.",
      },
    ],
  },
];
