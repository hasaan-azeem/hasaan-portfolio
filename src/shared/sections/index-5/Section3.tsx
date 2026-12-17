import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import { isCaptureMode } from "@/shared/effects/captureMode";
import { PROJECTS } from "../../sections/projects/projectsData";
import "./Section3.css";

const ARROW_DIAGONAL_SVG = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M3 13L13 3M4 3H13V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ARROW_RIGHT_SVG = (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M2 9H15M10 4L15 9L10 14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IMAGE_SIZE = { width: 1448, height: 1086 };

export default function Section3() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(
    PROJECTS[0]?.slug ?? null,
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const root = document.documentElement;
    const inViewClass = "s3-projects-in-view";
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle(inViewClass, entry.isIntersecting);
    });

    observer.observe(section);

    return () => {
      observer.disconnect();
      root.classList.remove(inViewClass);
    };
  }, []);

  /* Opening/closing a row changes the page height. Any GSAP ScrollTrigger on the
     page (other sections, fade animations) must recalculate its positions,
     otherwise elements can appear in the wrong place while scrolling. */
  useEffect(() => {
    if (isCaptureMode()) return;

    let cancelled = false;
    const t = window.setTimeout(() => {
      void import("gsap/ScrollTrigger").then(({ default: ScrollTrigger }) => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }, 720); // slightly longer than the 650ms open/close animation

    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [activeProject]);

  const toggle = (slug: string) =>
    setActiveProject((current) => (current === slug ? null : slug));

  return (
    <section ref={sectionRef} className="s3-projects-section" id="projects">
      <div className="s3-projects-container">

        {/* HEADER */}
        <header className="s3-projects-header">
          <div className="s3-projects-eyebrow">
            <span>Selected Work</span>
            <span className="s3-eyebrow-arrow">{ARROW_DIAGONAL_SVG}</span>
          </div>

          <div className="s3-projects-heading-row">
            <h2 className="s3-main-title" id="projects-title">
              <RevealText>My portfolio</RevealText>
            </h2>

          </div>
        </header>

        {/* PROJECT LIST */}
        <div className="s3-project-list" aria-labelledby="projects-title">
          {PROJECTS.map((project) => {
            const isActive = activeProject === project.slug;

            const categories = Array.isArray(project.category)
              ? project.category
              : [project.category];

            return (
              <article
                key={project.slug}
                className={`s3-project-row ${isActive ? "is-active" : ""}`}
              >
                {/* HEADER ROW (always visible) */}
                <div
                  className="s3-project-row-main"
                  onClick={() => toggle(project.slug)}
                >
                  <h3 className="s3-project-title">{project.title}</h3>

                  <p className="s3-project-description">
                    {project.description}
                  </p>

                  <div className="s3-project-information">
                    <div className="s3-project-categories">
                      {categories.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>

                    <span className="s3-project-client">
                      {project.client
                        ? `Client: ${project.client}`
                        : project.status}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="s3-project-toggle"
                    aria-label={
                      isActive
                        ? `Collapse ${project.title}`
                        : `Expand ${project.title}`
                    }
                    aria-expanded={isActive}
                    aria-controls={`project-panel-${project.slug}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(project.slug);
                    }}
                  >
                    <span className="s3-toggle-icon" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </div>

                {/* EXPANDING PANEL */}
                <div
                  id={`project-panel-${project.slug}`}
                  className={`s3-project-expanded ${isActive ? "is-open" : ""}`}
                  aria-hidden={!isActive}
                >
                  <div className="s3-project-expanded-inner">
                    <div className="s3-project-expanded-content">

                      <div className="s3-feature">
                        <figure className="s3-feature-image s3-reveal">
                          <img
                            src={project.desktopImage}
                            alt={project.imageAlt}
                            width={IMAGE_SIZE.width}
                            height={IMAGE_SIZE.height}
                            decoding="async"
                          />
                        </figure>

                        <div
                          className="s3-feature-details s3-reveal"
                          style={{ "--s3-delay": "110ms" } as CSSProperties}
                        >
                          <div>
                            <span className="s3-feature-label">Outcome</span>
                            <p className="s3-feature-outcome">
                              {project.outcome}
                            </p>
                          </div>

                          <div className="s3-feature-columns">
                            <div>
                              <span className="s3-feature-label">
                                Key Features
                              </span>
                              <ul className="s3-feature-list">
                                {project.features.map((f) => (
                                  <li key={f}>{f}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <span className="s3-feature-label">
                                Technologies
                              </span>
                              <div className="s3-tech-chips">
                                {project.technologies.map((t) => (
                                  <span key={t}>{t}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="s3-expanded-actions">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="s3-expanded-link"
                          tabIndex={isActive ? 0 : -1}
                        >
                          <span>View case study</span>
                          {ARROW_RIGHT_SVG}
                        </Link>

                        <Link
                          to="/contact"
                          className="s3-expanded-link"
                          tabIndex={isActive ? 0 : -1}
                        >
                          <span>Start a similar project</span>
                          {ARROW_RIGHT_SVG}
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
