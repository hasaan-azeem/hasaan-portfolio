import {
  selectPublishedBlogPosts,
  parseBlogPosts,
} from "@/lib/blog-validation";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPost } from "@/types/blog";

const markdownSources = import.meta.glob<string>(
  "../content/blog/*.md",
  { eager: true, query: "?raw", import: "default" },
);

const allBlogPosts = parseBlogPosts(markdownSources);
const publishedBlogPosts = selectPublishedBlogPosts(allBlogPosts);

export { BLOG_CATEGORIES };

export function getAllBlogPosts() {
  return allBlogPosts;
}

export function getPublishedBlogPosts() {
  return publishedBlogPosts;
}

export function getBlogPostBySlug(slug: string) {
  return publishedBlogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(post: BlogPost) {
  const publishedBySlug = new Map(
    publishedBlogPosts.map((publishedPost) => [publishedPost.slug, publishedPost]),
  );
  const related = post.relatedPostSlugs.flatMap((slug) => {
    const candidate = publishedBySlug.get(slug);
    return candidate ? [candidate] : [];
  });
  const relatedSlugs = new Set(related.map((relatedPost) => relatedPost.slug));

  return [
    ...related,
    ...publishedBlogPosts.filter(
      (candidate) =>
        candidate.slug !== post.slug && !relatedSlugs.has(candidate.slug),
    ),
  ];
}

export function getBlogPostsByCategory(category: BlogCategory) {
  return publishedBlogPosts.filter((post) => post.category === category);
}

function markdownText(markdown: string) {
  return markdown
    .replace(/```[^\n]*\n([\s\S]*?)```/g, " $1 ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(?:#{1,6}\s+|>\s?|[-*+]\s+|\d+[.)]\s+)/gm, "")
    .replace(/^\s*\|?[\s:|-]+\|?\s*$/gm, " ")
    .replace(/^\s*[-*_]{3,}\s*$/gm, " ")
    .replace(/[|*_~]/g, " ")
    .replace(/<[^>]*>/g, " ");
}

export function getBlogPostReadTime(post: BlogPost) {
  const wordCount = markdownText(post.content).match(/\S+/g)?.length ?? 0;
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

export function formatBlogPostDate(publishedAt: string) {
  const date = new Date(`${publishedAt}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
