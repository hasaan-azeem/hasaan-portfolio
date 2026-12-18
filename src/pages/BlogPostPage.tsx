import { Link, useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import {
  BLOG_POSTS,
  formatBlogPostDate,
  getBlogPostReadTime,
} from "@/content/blog/posts";
import "@/shared/elements/Breadcrumbs.css";
import SocialLinks from "@/shared/elements/SocialLinks";
import NotFoundPage from "@/pages/NotFoundPage";
import "./blog.css";

export default function BlogPostPage() {
  const { slug } = useParams();
  const postIndex = BLOG_POSTS.findIndex((item) => item.slug === slug);
  const post = BLOG_POSTS[postIndex];

  if (!post) return <NotFoundPage />;

  const otherPosts = [
    ...BLOG_POSTS.filter(
      (item) =>
        item.slug !== post.slug && post.relatedPostSlugs?.includes(item.slug),
    ),
    ...BLOG_POSTS.filter(
      (item) =>
        item.slug !== post.slug && !post.relatedPostSlugs?.includes(item.slug),
    ),
  ];

  return (
    <>
      <PageMeta
        title={`${post.title} | Hasaan Azeem`}
        description={post.excerpt}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            author: {
              "@type": "Person",
              name: "Hasaan Azeem",
            },
          },
        ]}
      />

      <article className="blog-post-page">
        <header className="blog-post-header">
          <div className="container blog-post-header__container">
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
              By Hasaan Azeem
            </span>
          </div>
        </header>

        <div className="container blog-post-content">
          <div className="blog-post-content__art" aria-hidden="true">
            <img src={post.cover} alt="" />
            <span>HASAAN / FIELD NOTES</span>
            <span>{post.category}</span>
          </div>

          <div className="blog-post-content__body">
            {post.content.map((block, index) => {
              if (block.type === "heading") {
                return <h2 key={index}>{block.text}</h2>;
              }

              if (block.type === "list") {
                return (
                  <ul key={index}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }

              return <p key={index}>{block.text}</p>;
            })}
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

          <section
            className="blog-post-recommendations"
            aria-labelledby="blog-post-recommendations-title"
          >
            <div className="blog-post-recommendations__heading">
              <div>
                <span>More to explore</span>
                <h2 id="blog-post-recommendations-title">
                  More articles for you
                </h2>
              </div>
              <Link to="/blog">Explore all posts →</Link>
            </div>

            {otherPosts.length > 0 ? (
              <div className="blog-grid blog-post-recommendations__grid">
                {otherPosts.map((otherPost) => (
                  <Link
                    key={otherPost.slug}
                    className="blog-card"
                    to={`/blog/${otherPost.slug}`}
                  >
                    <div className="blog-card__art" aria-hidden="true">
                      <img src={otherPost.cover} alt="" loading="lazy" />
                    </div>
                    <div className="blog-card__body">
                      <span className="blog-card__category">
                        {otherPost.category}
                      </span>
                      <h3>{otherPost.title}</h3>
                      <p>{otherPost.excerpt}</p>
                      <div className="blog-post-details">
                        <time dateTime={otherPost.publishedAt}>
                          {formatBlogPostDate(otherPost.publishedAt)}
                        </time>
                        <span>{getBlogPostReadTime(otherPost)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="blog-empty">
                More articles are on the way. Explore the blog to check back
                soon.
              </p>
            )}
          </section>

          <nav className="blog-post-navigation" aria-label="Blog navigation">
            <Link className="blog-post-all" to="/blog">
              ← All posts
            </Link>
          </nav>
        </div>
      </article>
    </>
  );
}
