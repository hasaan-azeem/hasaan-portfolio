
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
    SiReact,
    SiNextdotjs,
    SiJavascript,
    SiTypescript,
    SiTailwindcss,
    SiHtml5,
    SiCss,
    SiGsap,
    SiNodedotjs,
    SiExpress,
    SiPython,
    SiFastapi,
    SiFlask,
    SiDotnet,
    SiMongodb,
    SiPostgresql,
    SiMysql,
    SiFirebase,
    SiOpenid,
    SiAnthropic,
    SiGit,
    SiGithub,
    SiVercel,
    SiNetlify,
    SiWordpress,
    SiWoocommerce,
    SiElementor,
} from "react-icons/si";
import {
    TbApi,
    TbCloud,
    TbDatabase,
    TbPhoneCall,
    TbPlugConnected,
} from "react-icons/tb";

import RevealText from "@/shared/effects/RevealText";
import "./Section4.css";

type Skill = {
    name: string;
    description: string;
    icon: IconType;
};

type SkillGroup = {
    number: string;
    title: string;
    description: string;
    skills: Skill[];
};

const SKILL_GROUPS: SkillGroup[] = [
    {
        number: "01",
        title: "Frontend Development",
        description:
            "Creating responsive, intuitive interfaces with a focus on usability, performance and detail.",
        skills: [
            {
                name: "React",
                description: "Building dynamic, component-based user interfaces.",
                icon: SiReact,
            },
            {
                name: "Next.js",
                description: "Developing production-ready React applications.",
                icon: SiNextdotjs,
            },
            {
                name: "JavaScript",
                description: "Bringing interactive experiences to life.",
                icon: SiJavascript,
            },
            {
                name: "TypeScript",
                description: "Writing reliable and maintainable application code.",
                icon: SiTypescript,
            },
            {
                name: "Tailwind CSS",
                description: "Building consistent, responsive UI layouts.",
                icon: SiTailwindcss,
            },
            {
                name: "HTML5",
                description: "Structuring accessible and semantic web content.",
                icon: SiHtml5,
            },
            {
                name: "CSS3",
                description: "Crafting polished layouts and visual details.",
                icon: SiCss,
            },
            {
                name: "GSAP",
                description: "Creating smooth, expressive web animations.",
                icon: SiGsap,
            },
        ],
    },
    {
        number: "02",
        title: "Backend & APIs",
        description:
            "Building the logic, integrations and APIs that power reliable digital products.",
        skills: [
            {
                name: "Node.js",
                description: "Developing scalable server-side applications.",
                icon: SiNodedotjs,
            },
            {
                name: "Express.js",
                description: "Creating REST APIs and backend services.",
                icon: SiExpress,
            },
            {
                name: "Python",
                description: "Developing backend logic and automation workflows.",
                icon: SiPython,
            },
            {
                name: "FastAPI",
                description: "Building fast, typed Python APIs.",
                icon: SiFastapi,
            },
            {
                name: "Flask",
                description: "Creating lightweight Python web applications.",
                icon: SiFlask,
            },
            {
                name: ".NET",
                description: "Developing applications with the .NET ecosystem.",
                icon: SiDotnet,
            },
            {
                name: "REST APIs",
                description: "Connecting applications through structured endpoints.",
                icon: TbApi,
            },
            {
                name: "Integrations",
                description: "Connecting third-party services and platforms.",
                icon: TbPlugConnected,
            },
        ],
    },
    {
        number: "03",
        title: "Databases",
        description:
            "Organising application data with practical database design and reliable storage.",
        skills: [
            {
                name: "MongoDB",
                description: "Working with flexible, document-based data.",
                icon: SiMongodb,
            },
            {
                name: "PostgreSQL",
                description: "Managing relational data and complex queries.",
                icon: SiPostgresql,
            },
            {
                name: "MySQL",
                description: "Building applications around relational databases.",
                icon: SiMysql,
            },
            {
                name: "Firebase",
                description: "Using managed backend and real-time data services.",
                icon: SiFirebase,
            },
            {
                name: "Database Design",
                description: "Structuring data for maintainability and performance.",
                icon: TbDatabase,
            },
        ],
    },
    {
        number: "04",
        title: "AI & Automation",
        description:
            "Integrating AI capabilities and automating repetitive business workflows.",
        skills: [
            {
                name: "OpenAI",
                description: "Integrating language models into real applications.",
                icon: SiOpenid,
            },
            {
                name: "Claude",
                description: "Using AI models for reasoning and application workflows.",
                icon: SiAnthropic,
            },
            {
                name: "AI APIs",
                description: "Connecting AI services to existing products.",
                icon: TbApi,
            },
            {
                name: "Voice AI",
                description: "Building voice-based assistants and calling workflows.",
                icon: TbPhoneCall,
            },
            {
                name: "Automation",
                description: "Connecting tools to reduce repetitive manual work.",
                icon: TbPlugConnected,
            },
        ],
    },
    {
        number: "05",
        title: "Cloud & Deployment",
        description:
            "Managing source control, deployment and the tools that take applications live.",
        skills: [
            {
                name: "Git",
                description: "Tracking changes and managing code versions.",
                icon: SiGit,
            },
            {
                name: "GitHub",
                description: "Collaborating and managing software repositories.",
                icon: SiGithub,
            },
            {
                name: "Vercel",
                description: "Deploying modern frontend applications.",
                icon: SiVercel,
            },
            {
                name: "Netlify",
                description: "Publishing and managing web projects.",
                icon: SiNetlify,
            },
            {
                name: "Cloud",
                description: "Working with hosted application infrastructure.",
                icon: TbCloud,
            },
        ],
    },
    {
        number: "06",
        title: "CMS & Ecommerce",
        description:
            "Creating content-managed websites and practical online shopping experiences.",
        skills: [
            {
                name: "WordPress",
                description: "Building and managing content-driven websites.",
                icon: SiWordpress,
            },
            {
                name: "WooCommerce",
                description: "Creating and managing ecommerce stores.",
                icon: SiWoocommerce,
            },
            {
                name: "Elementor",
                description: "Designing and customising WordPress pages.",
                icon: SiElementor,
            },
        ],
    },
];

function SkillItem({
    skill,
    active,
    onActivate,
    onDeactivate,
}: {
    skill: Skill;
    active: boolean;
    onActivate: () => void;
    onDeactivate: () => void;
}) {
    const Icon = skill.icon;
    const tooltipId = `s4-skill-tooltip-${skill.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <button
            type="button"
            className={`s4-skill ${active ? "is-active" : ""}`}
            aria-label={skill.name}
            aria-describedby={tooltipId}
            onFocus={onActivate}
            onBlur={onDeactivate}
            onClick={onActivate}
        >
            <span className="s4-skill__icon">
                <Icon aria-hidden="true" />
            </span>

            <span className="s4-skill__tooltip" id={tooltipId} role="tooltip">
                <span className="s4-skill__tooltip-name">{skill.name}</span>
                <span className="s4-skill__tooltip-description">
                    {skill.description}
                </span>
            </span>
        </button>
    );
}

export default function Section4() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const [activeSkill, setActiveSkill] = useState<string | null>(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        const elements = section.querySelectorAll("[data-s4-reveal]");
        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="s4-section" id="skills" ref={sectionRef}>
            <div className="s4-container container">
                <div className="s4-heading" data-s4-reveal>
                    <div className="s4-heading__content">
                        <h2 className="s4-heading__title reveal-text">
                            <RevealText>
                                The tools behind
                                <br />
                                <span className="s4-heading__accent">the solutions.</span>
                            </RevealText>
                        </h2>

                        <p className="s4-heading__description">
                            A practical mix of technologies I use to build
                            digital products, connect systems and solve
                            real-world problems.
                        </p>
                    </div>
                </div>

                <div className="s4-groups">
                    {SKILL_GROUPS.map((group, index) => (
                        <article
                            className="s4-group"
                            data-s4-reveal
                            key={group.number}
                            style={
                                {
                                    "--s4-delay": `${index * 70}ms`,
                                } as CSSProperties
                            }
                        >
                            <div className="s4-group__number">
                                {group.number}
                            </div>

                            <div className="s4-group__info">
                                <h3 className="s4-group__title">
                                    {group.title}
                                </h3>
                                <p className="s4-group__description">
                                    {group.description}
                                </p>
                            </div>

                            <div className="s4-group__skills">
                                {group.skills.map((skill) => {
                                    const skillId = `${group.number}-${skill.name}`;

                                    return (
                                        <SkillItem
                                            key={skillId}
                                            skill={skill}
                                            active={activeSkill === skillId}
                                            onActivate={() =>
                                                setActiveSkill(skillId)
                                            }
                                            onDeactivate={() =>
                                                setActiveSkill((current) =>
                                                    current === skillId
                                                        ? null
                                                        : current
                                                )
                                            }
                                        />
                                    );
                                })}
                            </div>

                            <span className="s4-group__index" aria-hidden="true">
                                /
                            </span>
                        </article>
                    ))}
                </div>

                <div className="s4-footer" data-s4-reveal>
                    <span className="s4-footer__line" />
                    <p>
                        The right technology for the problem,
                        <span> not technology for its own sake.</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
