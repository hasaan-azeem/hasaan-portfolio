import PageMeta from "@/seo/PageMeta";
import { DEFAULT_DESCRIPTION } from "@/seo/site";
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
        description={DEFAULT_DESCRIPTION}
      />

      <main className="about-page">
        <AboutHero />
        <AboutIntro />
        <AboutExpertise />
        <AboutJourney />
        <AboutMarquee />
        <AboutFigures />
        <AboutCTA />
        {/* <AboutFooterBrand /> */}
      </main>
    </>
  );
}