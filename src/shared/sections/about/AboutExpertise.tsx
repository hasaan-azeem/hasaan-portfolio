import { Reveal } from "./motion";
import RevealText from "@/shared/effects/RevealText";
import type { PointerEvent } from "react";
import "./expertise-cards.css";

function ServiceIllustration({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 240 130" fill="none" aria-hidden="true" className="service-illustration">
      {index === 0 && (
        <>
          <path d="M42 45 120 18 198 45 120 72Z" />
          <path d="m42 59 78 27 78-27M42 73l78 27 78-27M42 87l78 27 78-27" />
          <path className="service-illustration__accent" d="m94 44 13-5m-13 5 13 5m39-10 13 5-13 5m-20 5 9-19" />
        </>
      )}
      {index === 1 && (
        <>
          <circle cx="120" cy="65" r="39" />
          <ellipse cx="120" cy="65" rx="61" ry="22" transform="rotate(-30 120 65)" />
          <ellipse cx="120" cy="65" rx="61" ry="22" transform="rotate(30 120 65)" />
          <path className="service-illustration__accent" d="m120 45 5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" />
          <circle className="service-illustration__accent" cx="72" cy="39" r="4" />
          <circle className="service-illustration__accent" cx="169" cy="91" r="4" />
        </>
      )}
      {index === 2 && (
        <>
          <rect x="35" y="46" width="42" height="36" rx="8" />
          <rect x="99" y="46" width="42" height="36" rx="8" />
          <rect x="163" y="46" width="42" height="36" rx="8" />
          <path d="M77 64h22m42 0h22M120 46V25h64v21M56 82v22h64V82" />
          <path className="service-illustration__accent" d="m48 64 6 6 11-13m46 7h18m-9-9v18m55-9h18m-7-7 7 7-7 7" />
        </>
      )}
    </svg>
  );
}

function moveSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
}

const expertise = [
  {
    number: "01",
    title: "Full stack development",
    description:
      "Responsive interfaces, robust APIs, databases, and complete web applications, from the first idea to deployment.",
    tags: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB"],
  },
  {
    number: "02",
    title: "AI engineering",
    description:
      "AI-powered features, agents, and intelligent products, including LLM integrations built with Groq and LangChain.",
    tags: ["LLMs", "Groq", "LangChain", "FastAPI"],
  },
  {
    number: "03",
    title: "Automation and deployment",
    description:
      "Workflows that remove repetitive work and connect tools, plus reliable deployment on Vercel or a self-managed VPS.",
    tags: ["n8n", "Vapi", "APIs", "Webhooks", "VPS"],
  },
];

export default function AboutExpertise() {
  return (
    <section className="about-section about-expertise">
      <div className="about-container container">
        <div className="about-section__heading">
          <span className="about-eyebrow">WHAT I DO</span>
        </div>

        <div className="about-expertise__intro">
          <Reveal as="h2" className="about-heading reveal-text">
            <RevealText>
              Where web engineering, AI, and <span>automation</span> meet
            </RevealText>
          </Reveal>
        </div>

        <div className="about-expertise__grid">
          {expertise.map((item, index) => (
            <Reveal
              className="service-card-reveal"
              delay={index * 120}
              key={item.number}
            >
              <article className="about-card service-card" onPointerMove={moveSpotlight}>
                <div className="service-card__art">
                  <ServiceIllustration index={index} />
                </div>
                <span className="about-card__number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="about-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
