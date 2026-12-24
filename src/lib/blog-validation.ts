import { Buffer } from "buffer";
import matter from "gray-matter";
import { z } from "zod";
import { BLOG_CATEGORIES, type BlogPost } from "../types/blog";

const runtime = globalThis as typeof globalThis & { Buffer?: typeof Buffer };
if (!runtime.Buffer) {
  runtime.Buffer = Buffer;
}

function isValidISODate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const isoDate = z.preprocess(
  (value) =>
    value instanceof Date && Number.isFinite(value.getTime())
      ? value.toISOString().slice(0, 10)
      : value,
  z
    .string()
    .refine(isValidISODate, "Expected a valid date in YYYY-MM-DD format"),
);

const safeCover = z
  .string()
  .trim()
  .min(1)
  .refine(
    (cover) =>
      (cover.startsWith("/") && !cover.startsWith("//")) ||
      /^https:\/\//i.test(cover),
    "Expected a root-relative image path or an HTTPS URL",
  );

export const BlogFrontmatterSchema = z.object({
  title: z.string().trim().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  excerpt: z.string().trim().min(1),
  category: z.enum(BLOG_CATEGORIES),
  publishedAt: isoDate,
  updatedAt: isoDate.optional(),
  cover: safeCover,
  banner: safeCover.optional(),
  author: z.string().trim().min(1).default("Hasaan Azeem"),
  tags: z.array(z.string().trim().min(1)).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  seoTitle: z.string().trim().min(1).optional(),
  seoDescription: z.string().trim().min(1).optional(),
  relatedPostSlugs: z
    .array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/))
    .refine((slugs) => new Set(slugs).size === slugs.length, {
      message: "Related article slugs must be unique",
    })
    .default([]),
});

function sourceLabel(sourcePath: string) {
  return sourcePath.replace(/\\/g, "/");
}

function validateUnquotedDateFields(
  parsed: matter.GrayMatterFile<string>,
  sourcePath: string,
) {
  for (const field of ["publishedAt", "updatedAt"] as const) {
    if (!(parsed.data[field] instanceof Date)) continue;

    const rawValue = parsed.matter
      .match(new RegExp(`^\\s*${field}\\s*:\\s*([^\\r\\n#]+)`, "m"))?.[1]
      ?.trim()
      .replace(/^["']|["']$/g, "");

    if (!rawValue || !isValidISODate(rawValue)) {
      throw new Error(
        `Invalid blog metadata in ${sourceLabel(sourcePath)}:\n- ${field}: Expected a valid date in YYYY-MM-DD format`,
      );
    }
  }
}

export function parseBlogPosts(sources: Record<string, string>): BlogPost[] {
  const posts = Object.entries(sources).map(([sourcePath, source]) => {
    const label = sourceLabel(sourcePath);
    let parsed: matter.GrayMatterFile<string>;

    try {
      parsed = matter(source);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`Unable to parse Markdown frontmatter in ${label}: ${detail}`, {
        cause: error,
      });
    }

    validateUnquotedDateFields(parsed, sourcePath);

    const metadata = BlogFrontmatterSchema.safeParse(parsed.data);
    if (!metadata.success) {
      const details = metadata.error.issues
        .map((issue) => {
          const field = issue.path.length ? `${issue.path.join(".")}: ` : "";
          return `- ${field}${issue.message}`;
        })
        .join("\n");
      throw new Error(`Invalid blog metadata in ${label}:\n${details}`, {
        cause: metadata.error,
      });
    }

    const expectedSlug = sourcePath
      .replace(/\\/g, "/")
      .split("/")
      .pop()
      ?.replace(/\.md$/i, "");

    if (metadata.data.slug !== expectedSlug) {
      throw new Error(
        `Invalid blog metadata in ${label}: slug "${metadata.data.slug}" must match the Markdown filename "${expectedSlug}".`,
      );
    }

    const content = parsed.content.trim();
    if (!content) {
      throw new Error(`Markdown article ${label} has no content.`);
    }

    return {
      ...metadata.data,
      content,
      sourcePath: label,
    };
  });

  const bySlug = new Map<string, BlogPost>();
  for (const post of posts) {
    const existing = bySlug.get(post.slug);
    if (existing) {
      throw new Error(
        `Duplicate blog slug "${post.slug}" in ${existing.sourcePath} and ${post.sourcePath}.`,
      );
    }
    bySlug.set(post.slug, post);
  }

  for (const post of posts) {
    for (const relatedSlug of post.relatedPostSlugs) {
      if (!bySlug.has(relatedSlug)) {
        throw new Error(
          `Invalid relatedPostSlugs in ${post.sourcePath}: article "${relatedSlug}" does not exist.`,
        );
      }
      if (relatedSlug === post.slug) {
        throw new Error(
          `Invalid relatedPostSlugs in ${post.sourcePath}: an article cannot relate to itself.`,
        );
      }
    }
  }

  return posts;
}

export function selectPublishedBlogPosts(posts: BlogPost[]) {
  return posts
    .filter((post) => !post.draft)
    .sort(
      (first, second) =>
        second.publishedAt.localeCompare(first.publishedAt) ||
        first.slug.localeCompare(second.slug),
    );
}
