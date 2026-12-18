import PageMeta from "@/seo/PageMeta";
import AboutCTA from "@/shared/sections/about/AboutCTA";
import "@/shared/sections/about/about.css";
import PortfolioHero from "@/shared/sections/index-5/PortfolioHero";
import Section3 from "@/shared/sections/index-5/Section3";

export default function PortfolioPage() {
  return (
    <>
      <PageMeta
        title="Portfolio | Hasaan Azeem"
        description="Explore selected web applications, business software, and digital experiences designed and built by Hasaan Azeem."
      />

      <div className="about-page portfolio-page">
        <PortfolioHero />
        <Section3 showPortfolioLink={false} />
        <AboutCTA />
      </div>
    </>
  );
}
