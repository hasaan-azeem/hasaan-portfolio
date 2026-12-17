import PageMeta from "@/seo/PageMeta";
import Breadcrumbs from "@/shared/elements/Breadcrumbs";
import "@/shared/elements/Breadcrumbs.css";
import "./privacy-page.css";

const UPDATED_DATE = "17 December 2026";

const sections = [
  {
    number: "01",
    title: "Information you choose to share",
    content: (
      <>
        <p>
          You can browse this site without submitting a contact form. If you email or call me,
          or book a meeting through the embedded Google Calendar appointment page, I receive
          the details you choose to provide, such as your name, contact information, and the
          contents of your message or booking.
        </p>
        <p>
          Email and phone links open your own email or calling app. The booking calendar is
          embedded from Google and may receive basic connection information when you visit
          the Contact page. Booking details are handled by Google under its own privacy terms.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Information collected when you visit",
    content: (
      <>
        <p>
          If you allow optional analytics in the cookie banner, Google Analytics and Google Tag
          Manager are loaded to understand page visits and interactions, including page views,
          email link clicks, and outbound link clicks. They may use cookies or similar
          technologies and receive technical and usage information such as your browser,
          device, approximate location, and pages visited. If you reject analytics, these
          analytics tags are not loaded by this site.
        </p>
        <p>
          The site is hosted on Vercel. Like most hosting providers, Vercel may process basic
          connection and server log information to deliver, secure, and maintain the site.
          The site also requests its DM Sans font from Google Fonts. Social links take you to
          third-party websites that have their own privacy practices.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "How information is used",
    content: (
      <p>
        Information you send is used to respond to your inquiry or manage a meeting you
        requested. Site analytics help me understand how the portfolio is used and improve its
        content and performance. I do not sell your personal information.
      </p>
    ),
  },
  {
    number: "04",
    title: "Sharing and international processing",
    content: (
      <p>
        Information may be processed by the service providers described above to provide
        hosting, analytics, email, or appointment services. Those providers may process data
        in countries other than your own under their respective terms and privacy policies.
        I do not otherwise share information you send except where needed to respond, where
        required by law, or to protect the site and its users.
      </p>
    ),
  },
  {
    number: "05",
    title: "Retention and security",
    content: (
      <p>
        Messages and booking details are kept only as long as reasonably needed to handle your
        request, maintain relevant records, or meet legal obligations. I use reasonable care
        to protect information, but no website or method of electronic transmission can be
        guaranteed to be completely secure.
      </p>
    ),
  },
  {
    number: "06",
    title: "Your choices and requests",
    content: (
      <>
        <p>
          You can change your analytics choice at any time using Cookie Settings in the footer.
          The site saves your choice in your browser&apos;s local storage. You can also clear it
          through your browser&apos;s site data settings. Google&apos;s embedded calendar and linked
          third-party services operate under their own privacy settings.
        </p>
        <p>
          To ask about, correct, or request deletion of information you have sent me, email
          <a href="mailto:hasaanazeem07@outlook.com"> hasaanazeem07@outlook.com</a>. Depending
          on where you live, you may have additional privacy rights under local law.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Children and policy updates",
    content: (
      <>
        <p>
          This portfolio is intended for a general audience and is not directed to children.
          I do not knowingly seek to collect personal information from children through this site.
        </p>
        <p>
          This policy may be updated as the site or its services change. The date above shows
          when it was last reviewed. Any updated version will be published on this page.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy | Hasaan Azeem"
        description="Learn how the Hasaan Azeem portfolio handles information, analytics, appointment booking, and privacy requests."
      />

      <main className="privacy-page">
        <div className="container pt-85">
          <Breadcrumbs current="Privacy Policy" />
        </div>

        <section className="privacy-hero container">
          <span className="privacy-eyebrow">YOUR INFORMATION, EXPLAINED</span>
          <h1>Privacy Policy</h1>
          <p className="privacy-hero__intro">
            A clear note on what this portfolio collects, how it is used, and the choices
            available to you.
          </p>
          <p className="privacy-updated">Last updated {UPDATED_DATE}</p>
        </section>

        <div className="container privacy-content">
          {sections.map((section) => (
            <section className="privacy-section" key={section.number}>
              <span className="privacy-section__number">{section.number}</span>
              <div className="privacy-section__body">
                <h2>{section.title}</h2>
                <div className="privacy-section__copy">{section.content}</div>
              </div>
            </section>
          ))}

          <div className="privacy-contact">
            <span className="privacy-eyebrow">QUESTIONS?</span>
            <p>For privacy questions or requests, get in touch.</p>
            <a href="mailto:hasaanazeem07@outlook.com">hasaanazeem07@outlook.com ↗</a>
          </div>
        </div>
      </main>
    </>
  );
}
