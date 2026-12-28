import { useEffect, useRef } from "react";
import { isCaptureMode } from "@/shared/effects/captureMode";
import "./FeaturedQuote.css";

export default function FeaturedQuote() {
    const sectionRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || isCaptureMode()) return;

        let mounted = true;
        let context: { revert?: () => void } | null = null;

        const init = async () => {
            const gsap = (await import("gsap")).default;
            const { default: ScrollTrigger } = await import("gsap/ScrollTrigger");
            gsap.registerPlugin(ScrollTrigger);

            if (!mounted) return;

            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (reduceMotion) return;

            const portrait = section.querySelector(".featured-quote__portrait");
            const quote = section.querySelector(".featured-quote__quote");
            const attribution = section.querySelector(".featured-quote__attribution");
            const source = section.querySelector(".featured-quote__source");

            if (!portrait || !quote || !attribution || !source) return;

            gsap.set([portrait, quote, attribution, source], {
                opacity: 0,
                willChange: "opacity, transform",
            });
            gsap.set([attribution, source], { y: 8 });

            context = gsap.context(() => {
                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: "top 82%",
                        once: true,
                    },
                });

                timeline
                    .fromTo(
                        portrait,
                        { y: 18 },
                        { y: 0, opacity: 1, duration: 0.75, ease: "power2.out" },
                    )
                    .fromTo(
                        quote,
                        { y: 14, clipPath: "inset(0 0 18% 0)" },
                        {
                            y: 0,
                            opacity: 1,
                            clipPath: "inset(0 0 0% 0)",
                            duration: 0.95,
                            ease: "power3.out",
                        },
                        "-=0.45",
                    )
                    .to(
                        [attribution, source],
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.65,
                            stagger: 0.12,
                            ease: "power2.out",
                        },
                        "-=0.45",
                    );

                timeline.eventCallback("onComplete", () => {
                    gsap.set([portrait, quote, attribution, source], {
                        clearProps: "willChange",
                    });
                });
            });
        };

        void init();

        return () => {
            mounted = false;
            context?.revert?.();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="featured-quote"
            aria-labelledby="featured-quote-text"
        >
            <div className="featured-quote__container container">
                <div className="featured-quote__content">
                    <figure className="featured-quote__portrait">
                        <img
                            src="/assets/imgs/pages/jeff-sutherland.jpg"
                            alt="Jeff Sutherland"
                            width={500}
                            height={500}
                            loading="lazy"
                            decoding="async"
                        />
                    </figure>

                    <blockquote
                        id="featured-quote-text"
                        className="featured-quote__quote"
                    >
                        &quot;The art of doing twice the work in half the time is a continuous journey. You are never done because there's always a better way.&quot;
                    </blockquote>

                    <p className="featured-quote__attribution">
                        Jeff Sutherland
                    </p>

                    <cite className="featured-quote__source">
                        Sutherland, Jeff. &quot;Scrum: The Art of Doing Twice the Work in Half the Time.&quot; Crown Business, 2014.
                    </cite>
                </div>
            </div>
        </section>
    );
}
