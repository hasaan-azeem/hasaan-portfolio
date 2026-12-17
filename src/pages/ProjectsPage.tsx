import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { PROJECTS } from "@/shared/sections/projects/projectsData";

export default function ProjectsPage() {
  return (
    <>
      <PageMeta
        title="Projects | Hasaan Azeem"
        description="Selected web application, e-commerce, security, and business software projects built by Hasaan Azeem."
      />

      <section className="container pt-150 pb-120">
        <header className="mb-5">
          <p className="text-uppercase">Selected work</p>
          <h1>Projects</h1>
          <p>
            Explore software projects across web application security, B2B
            commerce, and business management.
          </p>
        </header>

        <div className="row g-4">
          {PROJECTS.map((project) => (
            <div className="col-lg-4" key={project.slug}>
              <article className="h-100 border rounded-4 p-4">
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} project`}
                >
                  <img
                    src={project.desktopImage}
                    alt={project.imageAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="img-fluid rounded-3 mb-4"
                  />
                </Link>

                <p className="text-uppercase">
                  {project.category} · {project.status}
                </p>
                <h2 className="h3">
                  <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                </h2>
                <p>{project.description}</p>
                <p>
                  <strong>Stack:</strong> {project.technologies.join(", ")}
                </p>
                <Link to={`/case-studies#${project.slug}`}>
                  Read the case study
                </Link>
              </article>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
