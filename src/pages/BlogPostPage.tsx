import { Link, useParams } from "react-router-dom";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import type { Root } from "mdast";
import { useEffect, useRef, useState } from "react";
import PageMeta from "@/seo/PageMeta";
import { SITE_URL } from "@/seo/site";
import { DEFAULT_SITE_URL } from "@/seo/siteConfig";
import {
  formatBlogPostDate,
  getBlogPostBySlug,
  getPublishedBlogPosts,
  getBlogPostReadTime,
} from "@/lib/blog";
import "@/shared/elements/Breadcrumbs.css";
import SocialLinks from "@/shared/elements/SocialLinks";
import Highlighter from "@/shared/elements/Highlighter";
import NotFoundPage from "@/pages/NotFoundPage";
import "./blog.css";
import "./blog-reading.css";

const INTERNAL_ORIGINS = new Set(
  [SITE_URL, DEFAULT_SITE_URL].map((siteUrl) => new URL(siteUrl).origin),
);

function internalDestination(href?: string) {
  if (!href) return undefined;
  if (href.startsWith("/") && !href.startsWith("//")) return href;

  try {
    const url = new URL(href, SITE_URL);
    const localContact = ["localhost", "127.0.0.1"].includes(url.hostname) &&
      url.pathname === "/contact";
    if (INTERNAL_ORIGINS.has(url.origin) || localContact) {
      return `${url.pathname}${url.search}${url.hash}`;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

function headingSlug(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-") || "section";
}

function headingId(text: string, counts: Map<string, number>) {
  const slug = headingSlug(text);
  const count = (counts.get(slug) ?? 0) + 1;
  counts.set(slug, count);
  return count === 1 ? slug : `${slug}-${count}`;
}

function readingSections(content: string) {
  const counts = new Map<string, number>();
  let fence = "";
  return content.split(/\r?\n/).flatMap((line) => {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1][0];
      else if (marker[1][0] === fence) fence = "";
      return [];
    }
    const match = !fence && line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) return [];
    const title = match[2].replace(/[*_`]/g, "");
    const id = headingId(title, counts);
    return match[1].length >= 2 && match[1].length <= 3
      ? [{ title, id, level: match[1].length }]
      : [];
  });
}

function remarkReadingHeadings() {
  return (tree: Root) => {
    const counts = new Map<string, number>();
    const textOf = (node: { value?: string; children?: unknown[] }): string =>
      node.value ?? node.children?.map((child) => textOf(child as Parameters<typeof textOf>[0])).join("") ?? "";
    for (const node of tree.children) {
      if (node.type !== "heading") continue;
      const id = headingId(textOf(node), counts);
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
    }
  };
}

function BlogTableOfContents({ sections }: { sections: ReturnType<typeof readingSections> }) {
  const sidebar = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | undefined>();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | undefined;
      for (const section of sections) {
        const heading = document.getElementById(section.id);
        if (heading && heading.getBoundingClientRect().top <= 140) current = section.id;
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  useEffect(() => {
    const element = sidebar.current;
    if (!element) return;
    const measure = () => {
      element.style.setProperty("--toc-height", `${element.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!sections.length) return null;
  return (
    <aside className="blog-reading__sidebar" ref={sidebar} aria-label="Article contents">
      <nav className="blog-toc" aria-label="Table of contents">
        <strong>On this page</strong>
        <ul>
          {sections.map((section) => (
            <li key={section.id} className={section.level === 3 ? "blog-toc__sub" : undefined}>
              <a href={`#${section.id}`} aria-current={activeId === section.id ? "location" : undefined}>
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

const markdownComponents: Components = {
  a({ href, children, node: _node, ...props }) {
    const destination = internalDestination(href);
    if (destination) {
      const isProjectLink = destination.split(/[?#]/)[0] === "/contact" &&
        String(children).trim() === "Let's discuss your project";
      return (
        <Link to={destination} {...props} className={isProjectLink ? "blog-project-link" : props.className}>
          {isProjectLink ? (
            <Highlighter action="circle" color="#f0440e" isView>{children}</Highlighter>
          ) : children}
        </Link>
      );
    }

    const external = /^https?:\/\//i.test(href ?? "");
    return (
      <a
        href={href}
        {...props}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  img({ src, alt, node: _node, ...props }) {
    return (
      <img
        src={src}
        alt={alt ?? ""}
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        {...props}
      />
    );
  },
  table({ children, node: _node }) {
    return (
      <div className="blog-markdown-table">
        <table>{children}</table>
      </div>
    );
  },
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) return <NotFoundPage />;

  const publishedPosts = getPublishedBlogPosts();
  const postIndex = publishedPosts.findIndex(({ slug: postSlug }) => postSlug === post.slug);
  const previousPost = publishedPosts[postIndex + 1];
  const nextPost = postIndex > 0 ? publishedPosts[postIndex - 1] : undefined;
  const content = post.content.replace(/^#\s+[^\n]+\r?\n(?:\s*\r?\n)*/, "");
  const sections = readingSections(content);

  return (
    <>
      <PageMeta
        title={post.seoTitle ?? `${post.title} | Hasaan Azeem`}
        description={post.seoDescription ?? post.excerpt}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.seoDescription ?? post.excerpt,
            datePublished: post.publishedAt,
            ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
            image: post.banner ?? post.cover,
            keywords: post.tags,
            author: {
              "@type": "Person",
              name: post.author,
            },
          },
        ]}
      />

      <article className="blog-post-page">
        <div className="container blog-post-content">
          <div className="blog-reading">
            {sections.length > 0 && <BlogTableOfContents sections={sections} />}
            <div className="blog-reading__main">
            <nav
              aria-label="Breadcrumb"
              className="tbc blog-post-header__crumbs"
            >
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li aria-current="page">{post.title}</li>
              </ol>
            </nav>

            <div className={`blog-post-content__art${post.banner ? "" : " blog-post-content__art--cover"}`}>
              <img
                src={post.banner ?? post.cover}
                alt={`${post.title} article banner`}
                width={1200}
                height={675}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <header className="blog-post-header">
              <div className="blog-post-header__container">
            <div className="blog-post-header__meta">
              <span>{post.category}</span>
              <time dateTime={post.publishedAt}>
                {formatBlogPostDate(post.publishedAt)}
              </time>
              <span>{getBlogPostReadTime(post)}</span>
            </div>
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
            <span className="blog-post-header__author">
              By {post.author}
            </span>
              </div>
            </header>

          <div className="blog-post-content__body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkReadingHeadings]}
              rehypePlugins={[rehypeHighlight]}
              components={markdownComponents}
            >
              {content}
            </ReactMarkdown>
          </div>
            </div>
          </div>

          <section
            className="blog-post-connect"
            aria-labelledby="blog-post-connect-title"
          >
            <h2 id="blog-post-connect-title">Connect with Hasaan</h2>
            <p>
              Follow along for new posts, ideas, and resources on building
              useful software and growing a business online.
            </p>
            <SocialLinks
              variant="labeled"
              className="blog-post-connect__socials"
            />
            <div className="blog-post-connect__actions">
              <Link to="/contact">Start a project</Link>
              <Link to="/portfolio">See my projects</Link>
              <Link to="/blog">Explore all articles</Link>
            </div>
          </section>

          <nav className="blog-post-navigation" aria-label="Blog navigation">
            <div className="blog-post-navigation__posts">
              {previousPost && (
                <Link
                  className="blog-post-navigation__link blog-post-navigation__link--previous"
                  to={`/blog/${previousPost.slug}`}
                  aria-label={`Read previous article: ${previousPost.title}`}
                >
                  <img
                    src={previousPost.banner ?? previousPost.cover}
                    alt={`${previousPost.title} article cover`}
                    width={900}
                    height={506}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="blog-post-navigation__copy">
                    <span className="blog-post-navigation__label">
                      ← Read previous
                    </span>
                    <span className="blog-post-navigation__title">
                      {previousPost.title}
                    </span>
                  </span>
                </Link>
              )}

              {nextPost && (
                <Link
                  className="blog-post-navigation__link blog-post-navigation__link--next"
                  to={`/blog/${nextPost.slug}`}
                  aria-label={`Read next article: ${nextPost.title}`}
                >
                  <span className="blog-post-navigation__copy">
                    <span className="blog-post-navigation__label">
                      Read next →
                    </span>
                    <span className="blog-post-navigation__title">
                      {nextPost.title}
                    </span>
                  </span>
                  <img
                    src={nextPost.banner ?? nextPost.cover}
                    alt={`${nextPost.title} article cover`}
                    width={900}
                    height={506}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
              )}
            </div>
            <Link className="blog-post-all" to="/blog">
              ← All posts
            </Link>
          </nav>
        </div>
      </article>
    </>
  );
}
