import Breadcrumbs from "@/shared/elements/Breadcrumbs";
import "@/shared/elements/Breadcrumbs.css";
import "./PortfolioHero.css";

export default function PortfolioHero() {
  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-hero-title">
      <div className="container portfolio-hero__container">
        <div className="portfolio-hero__crumbs">
          <Breadcrumbs current="Portfolio" />
        </div>

        <div className="portfolio-hero__content">
          <h1 id="portfolio-hero-title">
            Digital work for businesses{" "}
            <span>ready for what&apos;s next.</span>
          </h1>

          <div className="portfolio-hero__intro">
            <p>
              A selection of web applications, business software, and practical
              AI experiences designed to solve real-world challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
