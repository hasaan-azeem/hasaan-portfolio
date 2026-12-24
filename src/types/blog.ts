export const BLOG_CATEGORIES = [
  "Product Thinking",
  "AI & Automation",
  "Web Development",
  "Business Software",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt?: string;
  cover: string;
  banner?: string;
  author: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  seoTitle?: string;
  seoDescription?: string;
  relatedPostSlugs: string[];
  content: string;
  sourcePath: string;
};
