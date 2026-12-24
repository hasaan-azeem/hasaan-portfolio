import PageMeta from "@/seo/PageMeta";
import { SITE_URL } from "@/seo/site";
import ContactSection from "@/shared/sections/contact/ContactSection";
import ContactDetails, { CONTACT_FAQS } from "@/shared/sections/contact/ContactDetails";
// import RelatedLinks from "@/shared/elements/RelatedLinks";
import Breadcrumbs from "@/shared/elements/Breadcrumbs";
import "@/shared/elements/Breadcrumbs.css";

export default function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact Hasaan Azeem | Full Stack Software Engineer"
        description="Get in touch with Hasaan Azeem about full-stack web development, business software, e-commerce platforms, or practical AI integrations."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${SITE_URL}/contact#faq`,
            url: `${SITE_URL}/contact#faq`,
            isPartOf: { "@id": `${SITE_URL}/contact#webpage` },
            mainEntity: CONTACT_FAQS.map((f, index) => ({
              "@type": "Question",
              "@id": `${SITE_URL}/contact#faq-question-${index + 1}`,
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <div className="contact-page-layout">
        <div className="pt-85" />

        <div className="container pt-40 d-flex justify-content-center">
          <Breadcrumbs current="Contact" />
        </div>

        <ContactSection />
        <ContactDetails />
        {/* <RelatedLinks /> */}
      </div>
    </>
  );
}
