// Adapted from Aceternity UI's Apple Cards Carousel for React and Vite.
// https://ui.aceternity.com/components/apple-cards-carousel
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import type { BlogPost } from "@/types/blog";
import { formatBlogPostDate, getBlogPostReadTime } from "@/lib/blog";
import "./apple-cards-carousel.css";

export default function AppleCardsCarousel({ posts }: { posts: BlogPost[] }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [arrows, setArrows] = useState({ left: false, right: false });
  const reducedMotion = useReducedMotion();

  const updateArrows = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setArrows({
      left: el.scrollLeft > 1,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0;
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [posts, updateArrows]);

  useEffect(() => {
    const el = dialog.current;
    if (!selected || !el) return;
    if (!el.open) el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [selected]);

  function scroll(direction: number) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".apple-blog-card");
    el.scrollBy({
      left: direction * ((card?.offsetWidth ?? 300) + 16),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  if (!posts.length) return null;

  return (
    <div className="apple-blog-carousel">
      <div className="apple-blog-track" ref={track} onScroll={updateArrows}>
        {posts.map((post) => (
          <motion.button
            type="button"
            className="apple-blog-card"
            key={post.slug}
            onClick={() => setSelected(post)}
            aria-haspopup="dialog"
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <img
              src={post.cover}
              alt={`${post.title} article cover`}
              width={900}
              height={506}
              loading="lazy"
              decoding="async"
            />
            <span className="apple-blog-card__shade" />
            <span className="apple-blog-card__text">
              <span>{post.category}</span>
              <strong>{post.title}</strong>
            </span>
          </motion.button>
        ))}
      </div>
      <div className="apple-blog-controls">
        <button type="button" aria-label="Previous articles" disabled={!arrows.left} onClick={() => scroll(-1)}>
          <FiChevronLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next articles" disabled={!arrows.right} onClick={() => scroll(1)}>
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>
      <dialog
        ref={dialog}
        className="apple-blog-dialog"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        aria-label={selected?.title ?? "Article preview"}
      >
        {selected && (
          <motion.div
            className="apple-blog-dialog__inner"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button className="apple-blog-dialog__close" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <FiX aria-hidden="true" />
            </button>
            <span className="apple-blog-dialog__category">{selected.category}</span>
            <h2>{selected.title}</h2>
            <p className="apple-blog-dialog__meta">
              {formatBlogPostDate(selected.publishedAt)} · {getBlogPostReadTime(selected)}
            </p>
            <img
              src={selected.banner ?? selected.cover}
              alt={`${selected.title} article preview`}
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <p>{selected.excerpt}</p>
            <Link to={`/blog/${selected.slug}`} onClick={() => dialog.current?.close()}>
              Read article →
            </Link>
          </motion.div>
        )}
      </dialog>
    </div>
  );
}
