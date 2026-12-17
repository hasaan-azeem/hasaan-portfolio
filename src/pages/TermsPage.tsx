import PageMeta from "@/seo/PageMeta";
import Breadcrumbs from "@/shared/elements/Breadcrumbs";
import "@/shared/elements/Breadcrumbs.css";
import "./privacy-page.css";

const sections = [
  {
    number: "01",
    title: "Using this website",
    text: "You may browse this portfolio for personal and informational use. Please use it lawfully, avoid disrupting the site, and do not attempt to gain unauthorized access to its systems or data.",
  },
  {
    number: "02",
    title: "Content and intellectual property",
    text: "Unless otherwise stated, the text, design, graphics, and original materials on this site belong to Hasaan Azeem. You may share links to public pages. Please ask before reproducing or using site materials for commercial purposes. Project names, logos, and other third-party materials remain the property of their respective owners.",
  },
  {
    number: "03",
    title: "Information on this site",
    text: "Portfolio content is provided for general information about my work and experience. I make reasonable efforts to keep it useful and current, but it may be incomplete or change over time. Do not rely on it as professional, technical, or business advice for a specific situation.",
  },
  {
    number: "04",
    title: "External services and links",
    text: "This site links to or embeds services operated by others, including social networks and Google Calendar appointment booking. Those services are governed by their own terms and policies. I do not control their availability or content.",
  },
  {
    number: "05",
    title: "Availability and responsibility",
    text: "I aim to keep the site available and secure, but cannot promise uninterrupted or error-free access. To the extent permitted by applicable law, the site is provided without guarantees and I am not responsible for losses caused by using or being unable to use it. Nothing in these terms excludes rights or responsibilities that cannot be excluded under applicable law.",
  },
  {
    number: "06",
    title: "Changes and contact",
    text: "These terms may be updated as the site changes. The latest version will appear on this page. If you have a question about these terms, contact me at hasaanazeem07@outlook.com.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms of Service | Hasaan Azeem"
        description="Terms for using the Hasaan Azeem portfolio website and its content."
      />

      <main className="privacy-page">
        <div className="container pt-85">
          <Breadcrumbs current="Terms of Service" />
        </div>

        <section className="privacy-hero container">
          <span className="privacy-eyebrow">A FEW SIMPLE GROUND RULES</span>
          <h1>Terms of Service</h1>
          <p className="privacy-hero__intro">
            These terms cover your use of Hasaan Azeem&apos;s portfolio website.
          </p>
          <p className="privacy-updated">Last updated 17 December 2026</p>
        </section>

        <div className="container privacy-content">
          {sections.map((section) => (
            <section className="privacy-section" key={section.number}>
              <span className="privacy-section__number">{section.number}</span>
              <div className="privacy-section__body">
                <h2>{section.title}</h2>
                <div className="privacy-section__copy"><p>{section.text}</p></div>
              </div>
            </section>
          ))}
          <div className="privacy-contact">
            <span className="privacy-eyebrow">NEED TO GET IN TOUCH?</span>
            <p>Questions about these terms are welcome.</p>
            <a href="mailto:hasaanazeem07@outlook.com">hasaanazeem07@outlook.com ↗</a>
          </div>
        </div>
      </main>
    </>
  );
}
