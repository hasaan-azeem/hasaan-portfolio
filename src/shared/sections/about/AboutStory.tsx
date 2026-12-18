export default function AboutStory() {
  return (
    <section className="about-section about-story">
      <div className="about-container container">
        <div className="about-section__heading">
          <span className="about-eyebrow">01 / THE PERSON BEHIND THE CODE</span>
          <span className="about-section__side-label">MY STORY</span>
        </div>

        <div className="about-story__grid">
          <h2 className="about-heading">
            More than just
            <br />
            writing <span>code.</span>
          </h2>

          <div className="about-story__content">
            <p className="about-story__lead">
              I enjoy turning complex problems into simple, useful digital
              experiences.
            </p>

            <p>
              My journey into technology started with curiosity about how
              websites and applications work. That curiosity gradually became
              a passion for building complete products, from the first idea
              and interface to backend systems and deployment.
            </p>

            <p>
              With a background in Information Technology, I work across
              frontend and backend development while exploring how artificial
              intelligence can make software and everyday business processes
              more capable.
            </p>

            <p>
              I believe good technology should do more than look impressive.
              It should solve real problems, feel intuitive, and create
              meaningful value for the people using it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}