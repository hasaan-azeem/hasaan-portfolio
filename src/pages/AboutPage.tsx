import PageMeta from "@/seo/PageMeta";
import BlogCarouselSection from "@/shared/sections/BlogCarouselSection";
import {
  AboutHero,
  AboutIntro,
  AboutExpertise,
  AboutJourney,
  AboutMarquee,
  AboutFigures,
  AboutCTA,
  // AboutFooterBrand,
} from "@/shared/sections/about/index";
import "@/shared/sections/about/about.css";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Hasaan Azeem | Full Stack Software Engineer"
        description="Learn about Hasaan Azeem's background, education, and approach to building thoughtful web applications and practical software."
      />

      <main className="about-page">
        <AboutHero />
        <AboutIntro />
        <AboutExpertise />
        <AboutJourney />
        <AboutMarquee />
        <AboutFigures />
        <BlogCarouselSection />
        <AboutCTA />
      </main>
    </>
  );
}
