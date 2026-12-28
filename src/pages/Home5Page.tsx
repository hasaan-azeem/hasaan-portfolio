
import PageMeta from "@/seo/PageMeta";
import { DEFAULT_DESCRIPTION, SITE_URL } from "@/seo/site";
import AboutFaq, { FAQS } from "@/shared/sections/index-5/AboutFaq";
import CinematicHero from "@/shared/sections/index-5/CinematicHero";
import Section2 from "@/shared/sections/index-5/Section2";
import FeaturedQuote from "@/shared/sections/index-5/FeaturedQuote";
import Section3 from "@/shared/sections/index-5/Section3";
import Section4 from "@/shared/sections/index-5/Section4";
import Section5 from "@/shared/sections/index-5/Section5";
import Section6 from "@/shared/sections/index-5/Section6";
import BlogCarouselSection from "@/shared/sections/BlogCarouselSection";

export default function Home5Page() {
  return (
    <>
      <PageMeta
        title="Hasaan Azeem | Full Stack Software Engineer"
        description={DEFAULT_DESCRIPTION}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${SITE_URL}/#faq`,
            url: `${SITE_URL}/#faq`,
            isPartOf: { "@id": `${SITE_URL}/#webpage` },
            mainEntity: FAQS.map((f, index) => ({
              "@type": "Question",
              "@id": `${SITE_URL}/#faq-question-${index + 1}`,
              name: f.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.a,
              },
            })),
          },
        ]}
      />

      <CinematicHero />
      <Section2 />
      <FeaturedQuote />
      <Section4 />
      <Section3 />
      <Section5 />
      <Section6 />
      <BlogCarouselSection />
      <AboutFaq />
    </>
  );
}
