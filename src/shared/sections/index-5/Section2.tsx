
import { BOOKING_URL } from "@/seo/site";
import "./Section2.css";
import RevealText from "@/shared/effects/RevealText";

const APPROACH = [
    "Understand the business challenge before choosing the technology.",
    "Build practical solutions around real user and business needs.",
    "Improve, refine, and scale with long-term value in mind.",
];

const ARROW = (
    <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <path
            d="M2.5 11.5L11.5 2.5M3.5 2.5H11.5V10.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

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

export default function Section2() {
    return (
        <section
            id="about"
            className="about-story"
            aria-labelledby="about-story-title"
        >
            <div className="about-story__container container">

                {/* Section intro */}
                <div className="about-story__intro">

                    <div className="about-story__eyebrow">
                        <span>WHY ME</span>
                        <span className="s3-eyebrow-arrow">
                            {ARROW_DIAGONAL_SVG}
                        </span>
                    </div>

                    <div className="about-story__heading-wrap">
                        <h2 id="about-story-title" className="reveal-text">
                            <RevealText>
                                I turn business challenges into{" "}
                                <span>practical digital solutions.</span>
                            </RevealText>
                        </h2>

                        <p className="about-story__intro-note">
                            Engineering mindset. Business-first thinking.
                            Technology that delivers real value.
                        </p>
                    </div>

                </div>

                {/* Main story layout */}
                <div className="about-story__main">

                    {/* Personal image */}
                    <div className="about-story__visual">

                        <div className="about-story__image-wrap">

                            <img
                                src="/assets/imgs/pages/hasaan_bento.webp"
                                alt="Hasaan Azeem"
                                className="about-story__image"
                                width={600}
                                height={720}
                                loading="lazy"
                                decoding="async"
                            />

                            <div className="about-story__image-shade" />

                            <div className="about-story__image-caption">
                                <span className="about-story__caption-label">
                                    THE PERSON BEHIND THE SOLUTIONS
                                </span>

                                <span className="about-story__caption-name">
                                    Hasaan Azeem
                                </span>

                                <span className="about-story__caption-role">
                                    Full Stack Software Engineer
                                </span>
                            </div>

                            <div className="about-story__image-index">
                                01 <span>/ ABOUT</span>
                            </div>

                        </div>

                        <div className="about-story__visual-note">
                            <span className="about-story__note-mark">“</span>
                            <p>
                                Good technology doesn't just solve problems.
                                It makes better ways of working possible.
                            </p>
                        </div>

                    </div>

                    {/* Personal story */}
                    <div className="about-story__content">

                        <div className="about-story__story-label">
                            <span>MY STORY</span>
                            <span className="about-story__story-line" />
                        </div>

                        <div className="about-story__story-copy">

                            <p className="about-story__lead">
                                I’m Hasaan, a Full Stack Software Engineer
                                helping businesses solve operational challenges,
                                streamline workflows, and turn ideas into
                                practical digital solutions through software and AI.
                            </p>

                            <p>
                                I approach software from a business perspective.
                                Every project starts with understanding what's
                                slowing a business down, what can be improved,
                                and where technology can make a meaningful difference.
                            </p>

                            <p>
                                My experience includes e-commerce platforms,
                                business websites, custom management systems,
                                security tools, and AI-powered integrations.
                                I work across the entire process, from understanding
                                requirements to building and deploying solutions.
                            </p>

                            <p>
                                My focus is simple: build software that reduces
                                unnecessary work, improves processes, and gives
                                businesses room to grow. I bring together
                                full-stack development, product thinking, and
                                practical AI automation to make that happen.
                            </p>

                        </div>

                        {/* Working philosophy */}
                        <div className="about-story__approach">

                            <div className="about-story__approach-heading">
                                HOW I APPROACH PROBLEMS
                            </div>

                            <div className="about-story__approach-list">
                                {APPROACH.map((item, index) => (
                                    <div
                                        className="about-story__approach-item"
                                        key={item}
                                    >
                                        <span className="about-story__approach-number">
                                            0{index + 1}
                                        </span>

                                        <p>{item}</p>
                                    </div>
                                ))}
                            </div>

                        </div>

                        {/* CTA */}
                        <div className="about-story__actions">
                            <a
                                className="at-btn about-story__booking-btn"
                                href={BOOKING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span>
                                    <span className="text-1">
                                        Let's discuss your project
                                    </span>
                                    <span className="text-2">
                                        Let's discuss your project
                                    </span>
                                </span>
                                <i>
                                    {ARROW}
                                    {ARROW}
                                </i>
                            </a>

                            <span className="about-story__availability">
                                Open to meaningful projects and collaborations
                            </span>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
