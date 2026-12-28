import { KitScripts } from "@/components/site/KitScripts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects, getProject } from "@/data/projects";
import { profile } from "@/data/profile";
import { SHOW_PROJECTS } from "@/lib/site";

/** Only the slugs in data/projects.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} — ${project.type} case study`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      url: `/work/${project.slug}`,
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description: project.description },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!SHOW_PROJECTS) notFound();
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = allProjects.findIndex((p) => p.slug === project.slug);
  const next = allProjects[(index + 1) % allProjects.length];
  const { caseStudy } = project;

  return (
    <article className="page" aria-labelledby="case-h">
      <div className="wrap">
        <p><a className="link link--back" href="/work">All work</a></p>

        <header className="case-head">
          {project.logo ? <img src={project.logo} alt={`${project.title} logo`} width={96} height={96} /> : null}
          <div className="stack-4">
            <p className="muted">{project.type}</p>
            <h1 id="case-h">{project.title}</h1>
          </div>
        </header>
        <p className="page__lead">{project.description}</p>
        <div className="btn-row">
          <a className="btn btn--primary" href="/#contact-form">Get in touch</a>
          <a className="btn btn--secondary" href={project.url} target="_blank" rel="noopener noreferrer">
            Visit the live product
          </a>
        </div>

        <div className="case-cols">
          <div className="prose">
            <h2>The problem</h2>
            <p>{caseStudy.problem}</p>
            <h2>What I built</h2>
            <p>{caseStudy.approach}</p>
            <h2>Highlights</h2>
            <ul className="rows rows--plain">
              {caseStudy.highlights.map((item) => (
                <li key={item}><span className="rows__name">{item}</span></li>
              ))}
            </ul>
          </div>
          <aside className="stack-6" aria-label="Project details">
            <div className="stack-2">
              <h2>Stack</h2>
              <ul className="meta">
                {project.stack.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </div>
            <div className="stack-2">
              <h2>Live</h2>
              <p>
                <a className="link" href={project.url} target="_blank" rel="noopener noreferrer">
                  {new URL(project.url).hostname}
                </a>
              </p>
            </div>
            <div className="stack-2">
              <h2>Have a project like this in mind?</h2>
              <p>{profile.ctaSubtitle}</p>
            </div>
          </aside>
        </div>

        {next && next.slug !== project.slug ? (
          <p>
            <a className="link" href={`/work/${next.slug}`}>Next project: {next.title}</a>
          </p>
        ) : null}
      </div>
      <KitScripts />
    </article>
  );
}
