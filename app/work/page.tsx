import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects } from "@/data/projects";
import { SHOW_PROJECTS } from "@/lib/site";

const description =
  "Products designed, built, and shipped end to end — web apps, realtime systems, and the platform services behind them.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Work", description, url: "/work" },
};

export default function WorkPage() {
  if (!SHOW_PROJECTS) notFound();
  return (
    <article className="page" aria-labelledby="work-h">
      <div className="wrap">
        <h1 id="work-h">Products I&apos;ve built and shipped</h1>
        <p className="page__lead">{description}</p>
        <ul className="work-list">
          {allProjects.map((project) => (
            <li key={project.slug}>
              <a className="grid" href={`/work/${project.slug}`}>
                <div className="col-head">
                  {project.logo ? <img className="logo" src={project.logo} alt="" width={56} height={56} /> : null}
                  <div>
                    <h2>{project.title}</h2>
                    <p className="muted">{project.type}</p>
                  </div>
                </div>
                <div className="col-body">
                  <p>{project.description}</p>
                  <ul className="meta">
                    {project.stack.map((s) => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
