
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, readdirSync } from "node:fs";
import path from "path";
import { execSync } from "child_process";
import { PROJECTS } from "./src/shared/sections/projects/projectsData";
import {
  parseBlogPosts,
  selectPublishedBlogPosts,
} from "./src/lib/blog-validation";
import { getSiteUrl } from "./src/seo/siteConfig";

// Pages included in sitemap.xml
// Keep these routes synchronized with src/App.tsx and scripts/prerender.mjs.
const PAGE_SOURCES: Record<string, string> = {
  "/": "src/pages/Home5Page.tsx",
  "/portfolio": "src/pages/PortfolioPage.tsx",
  "/blog": "src/pages/BlogPage.tsx",
  "/about": "src/pages/AboutPage.tsx",
  "/contact": "src/pages/ContactPage.tsx",
  "/privacy": "src/pages/PrivacyPage.tsx",
  "/terms": "src/pages/TermsPage.tsx",
  "/projects/webxguard": "src/shared/sections/projects/projectsData.ts",
  "/projects/nordvia": "src/shared/sections/projects/projectsData.ts",
  "/projects/nexora": "src/shared/sections/projects/projectsData.ts",
};

function readPublishedBlogPosts() {
  const contentDirectory = path.resolve("src/content/blog");
  const sources = Object.fromEntries(
    readdirSync(contentDirectory)
      .filter((file) => file.endsWith(".md"))
      .sort()
      .map((file) => [
        `../content/blog/${file}`,
        readFileSync(path.join(contentDirectory, file), "utf8"),
      ]),
  );

  return selectPublishedBlogPosts(parseBlogPosts(sources));
}

function git(cmd: string) {
  try {
    return execSync(`git ${cmd}`, {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    return "";
  }
}

/**
 * Get published and modified dates from Git history.
 * Falls back to today's date if Git history is unavailable.
 */
function pageDates() {
  const today = new Date().toISOString().slice(0, 10);

  const out: Record<
    string,
    { published: string; modified: string }
  > = {};

  for (const [route, file] of Object.entries(PAGE_SOURCES)) {
    const log = git(`log --format=%cs -- ${file}`)
      .split("\n")
      .filter(Boolean);

    out[route] = {
      modified: log[0] || today,
      published: log[log.length - 1] || today,
    };
  }

  return out;
}

const SITEMAP_PATHS: Array<{
  path: string;
  modified?: string;
}> = [
  { path: "/" },
  { path: "/portfolio" },
  { path: "/blog" },
  { path: "/about" },
  { path: "/contact" },
  { path: "/privacy" },
  { path: "/terms" },
  ...PROJECTS.map((project) => ({
    path: `/projects/${project.slug}`,
  })),
  ...readPublishedBlogPosts().map((post) => ({
    path: `/blog/${post.slug}`,
    modified: post.updatedAt ?? post.publishedAt,
  })),
];

function seoFiles(
  siteUrl: string,
  env: Record<string, string>,
  dates: ReturnType<typeof pageDates>
): Plugin {
  return {
    name: "seo-files",

    transformIndexHtml: {
      order: "pre",

      handler: (html) => {
        const verify = [
          env.VITE_GSC_VERIFICATION &&
            `<meta name="google-site-verification" content="${env.VITE_GSC_VERIFICATION}" />`,

          env.VITE_BING_VERIFICATION &&
            `<meta name="msvalidate.01" content="${env.VITE_BING_VERIFICATION}" />`,
        ]
          .filter(Boolean)
          .join("\n    ");

        return html
          .replaceAll("__SITE_URL__", siteUrl)
          .replace("<!--SEO_VERIFY-->", verify);
      },
    },

    generateBundle() {
      // Sitemap
      const urls = SITEMAP_PATHS.map(
        (p) => `
  <url>
    <loc>${siteUrl}${p.path === "/" ? "/" : p.path}</loc>
    ${p.modified ?? dates[p.path]?.modified ? `<lastmod>${p.modified ?? dates[p.path].modified}</lastmod>` : ""}
  </url>`
      ).join("\n");

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
      });

      // Robots.txt
      const bots = [
        "GPTBot",
        "OAI-SearchBot",
        "ChatGPT-User",
        "ClaudeBot",
        "Claude-User",
        "Claude-SearchBot",
        "PerplexityBot",
        "Google-Extended",
        "Applebot-Extended",
        "CCBot",
      ];

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *
Allow: /

# AI search and assistant crawlers are welcome
${bots
  .map((bot) => `User-agent: ${bot}\nAllow: /`)
  .join("\n\n")}

Sitemap: ${siteUrl}/sitemap.xml
`,
      });

      // llms.txt
      this.emitFile({
        type: "asset",
        fileName: "llms.txt",
        source: `# Hasaan Azeem

> Hasaan Azeem is a Full Stack Software Engineer based in Lahore, Pakistan, with a BSIT from the University of Gujrat. He builds web applications, business software, e-commerce platforms, and practical AI integrations & workflow automation.

## Key pages

- [Home](${siteUrl}/): Professional introduction, technical expertise, selected projects, and development approach.
- [About](${siteUrl}/about): Background, education, experience, and technical capabilities.
- [Contact](${siteUrl}/contact): Get in touch or book an appointment.
- [Portfolio](${siteUrl}/portfolio): Selected software projects and case studies.
- [Blog](${siteUrl}/blog): Practical notes on software, business, and AI.

## Selected projects

- WebXGuard: Web application security assessment platform.
- Nordvia Exports: B2B apparel sourcing and export business website.
- Nexora ERP: ERP and POS application built with .NET and SQL Server.
- ShopSwift: MERN stack ecommerce application.
- [WebXGuard project](${siteUrl}/projects/webxguard): Security assessment platform overview.
- [Nordvia Exports project](${siteUrl}/projects/nordvia): B2B apparel export website overview.
- [Nexora ERP project](${siteUrl}/projects/nexora): ERP platform overview.

## Technical expertise

- Frontend: React, Next.js, JavaScript, TypeScript, Tailwind CSS.
- Backend: Node.js, Express.js, Python, FastAPI, Flask.
- Databases: MongoDB, PostgreSQL, MySQL, SQL Server.
- AI: OpenAI API, Claude API, Groq, LangChain, AI integrations.
- Automation: n8n, Make, Zapier, Vapi.
- Other: AWS fundamentals, Git, WordPress, WooCommerce, Flutter.

## Official profiles

- LinkedIn: https://www.linkedin.com/in/hasaan-azeem/
- GitHub: https://github.com/hasaan-azeem
- YouTube: https://www.youtube.com/@Hasaan-azeem
- X: https://x.com/hasaanazeem
- Instagram: https://www.instagram.com/autophilo_03/

## Contact

- Location: Lahore, Pakistan.
- Email: hasaanazeem07@outlook.com
- Phone: +92 314 6802816
`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const dates = pageDates();

  const siteUrl = getSiteUrl(env.VITE_SITE_URL);

  return {
    plugins: [
      react(),
      seoFiles(siteUrl, env, dates),
    ],

    define: {
      __PAGE_DATES__: JSON.stringify(dates),
    },

    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom", "react-router-dom"],
            gsap: ["gsap"],
            swiper: ["swiper"],
            markdown: ["react-markdown", "remark-gfm", "rehype-highlight"],
            motion: ["motion"],
            three: ["three", "@react-three/fiber"],
          },
        },
      },
    },

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    server: {
      port: 5173,
      strictPort: true,
    },
  };
});
