import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { PROJECTS } from "@/shared/sections/projects/projectsData";

export default function CaseStudiesPage() {
  return (
    <>
      <PageMeta
        title="Case Studies | Hasaan Azeem"
        description="Technical case studies covering project problems, implementation approach, technology stacks, and outcomes."
      />

      <section className="container pt-150 pb-120">
        <header className="mb-5">
          <p className="text-uppercase">Project breakdowns</p>
          <h1>Case Studies</h1>
          <p>
            Each case study explains the problem, solution approach, tools,
            and current outcome without unsupported performance claims.
          </p>
        </header>

        {PROJECTS.map((project) => (
          <article
            className="mb-5 border rounded-4 p-4"
            id={project.slug}
            key={project.slug}
          >
            <p className="text-uppercase">
              {project.category} · {project.status}
            </p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <div className="row g-4">
              <section className="col-md-4">
                <h3 className="h5">Problem</h3>
                <p>{project.problem}</p>
              </section>
              <section className="col-md-4">
                <h3 className="h5">Solution and stack</h3>
                <p>{project.solution}</p>
                <p>
                  <strong>Technologies:</strong>{" "}
                  {project.technologies.join(", ")}
                </p>
              </section>
              <section className="col-md-4">
                <h3 className="h5">Outcome</h3>
                <p>{project.outcome}</p>
              </section>
            </div>

            <Link to={`/projects/${project.slug}`}>
              View full project details
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
