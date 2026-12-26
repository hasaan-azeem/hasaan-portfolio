import { Link } from "react-router-dom";
import AppleCardsCarousel from "@/shared/elements/AppleCardsCarousel";
import { getPublishedBlogPosts } from "@/lib/blog";
import RevealText from "@/shared/effects/RevealText";

export default function BlogCarouselSection() {
  const posts = getPublishedBlogPosts();
  if (!posts.length) return null;

  return (
    <section className="latest-blog-section" aria-labelledby="latest-blog-title">
      <div className="latest-blog-section__header">
        <h2 id="latest-blog-title" className="reveal-text">
          <RevealText>Latest articles</RevealText>
        </h2>
        <Link to="/blog">Explore all articles →</Link>
      </div>
      <AppleCardsCarousel posts={posts} />
    </section>
  );
}
