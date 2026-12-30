import { useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import {
  BLOG_CATEGORIES,
  formatBlogPostDate,
  getBlogPostsByCategory,
  getPublishedBlogPosts,
  getBlogPostReadTime,
} from "@/lib/blog";
import type { BlogPost, BlogCategory } from "@/types/blog";
import Breadcrumbs from "@/shared/elements/Breadcrumbs";
import "@/shared/elements/Breadcrumbs.css";
import RevealText from "@/shared/effects/RevealText";
import SocialLinks from "@/shared/elements/SocialLinks";
import "./blog.css";

function PostDetails({ post }: { post: BlogPost }) {
  return (
    <div className="blog-post-details">
      <time dateTime={post.publishedAt}>
        {formatBlogPostDate(post.publishedAt)}
      </time>
      <span>{getBlogPostReadTime(post)}</span>
    </div>
  );
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "All">("All");
  const categories: Array<BlogCategory | "All"> = ["All", ...BLOG_CATEGORIES];
  const visiblePosts =
    selectedCategory === "All"
      ? getPublishedBlogPosts()
      : getBlogPostsByCategory(selectedCategory);
  const featuredPost =
    visiblePosts.find((post) => post.featured) ?? visiblePosts[0];
  const otherPosts = visiblePosts.filter(
    (post) => post.slug !== featuredPost?.slug,
  );

  return (
    <>
      <PageMeta
        title="Blog | Hasaan Azeem"
        description="Practical notes on building software, improving business workflows, and using AI and automation thoughtfully."
      />

      <div className="blog-page">
        <section className="blog-hero" aria-labelledby="blog-title">
          <div className="container blog-hero__container">
            <div className="blog-hero__crumbs">
              <Breadcrumbs current="Blog" />
            </div>

            <h1 id="blog-title" className="reveal-text">
              <RevealText>Software, AI &amp; Business</RevealText>
            </h1>

            <p className="blog-hero__description">
              Practical ideas for building useful web applications, business
              tools, and thoughtful AI-powered workflows.
            </p>

            <SocialLinks
              variant="labeled"
              className="blog-hero__socials"
            />
          </div>
        </section>

        <section className="blog-feed" aria-label="Blog articles">
          <div className="blog-filters" aria-label="Filter articles by topic">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`blog-filter ${
                  selectedCategory === category ? "is-active" : ""
                }`}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="container blog-feed__container">
            {featuredPost ? (
              <>
                <Link
                  className="blog-featured"
                  to={`/blog/${featuredPost.slug}`}
                  aria-label={`Read featured article: ${featuredPost.title}`}
                >
                  <div className="blog-featured__art" aria-hidden="true">
                    <img
                      src={featuredPost.banner ?? featuredPost.cover}
                      alt={`${featuredPost.title} article cover`}
                      width={1200}
                      height={675}
                    />
                    <span className="blog-featured__art-label">
                      HASAAN AZEEM / FIELD NOTES
                    </span>
                  </div>

                  <div className="blog-featured__body">
                    <span className="blog-featured__eyebrow">
                      Latest · {featuredPost.category}
                    </span>
                    <h2>{featuredPost.title}</h2>
                    <p>{featuredPost.excerpt}</p>
                    <PostDetails post={featuredPost} />
                  </div>
                </Link>

                {otherPosts.length > 0 && (
                  <div className="blog-grid">
                    {otherPosts.map((post) => (
                      <Link
                        key={post.slug}
                        className="blog-card"
                        to={`/blog/${post.slug}`}
                        aria-label={`Read article: ${post.title}`}
                      >
                        <div className="blog-card__art" aria-hidden="true">
                          <img
                            src={post.cover}
                            alt={`${post.title} article cover`}
                            width={900}
                            height={506}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="blog-card__body">
                          <span className="blog-card__category">{post.category}</span>
                          <h2>{post.title}</h2>
                          <p>{post.excerpt}</p>
                          <PostDetails post={post} />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="blog-empty">
                No articles in this topic yet. Choose another category to
                explore more notes.
              </p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
