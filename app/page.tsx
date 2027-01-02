import type { ReactNode } from "react";
import { building } from "@/data/building";
import type { WorkArea } from "@/data/experience";
import { independentProjects } from "@/data/independent-projects";
import { learning, stack } from "@/data/stack";
import { getPortfolioContent } from "@/lib/content/server";
import { SHOW_BUILDING, SHOW_INDEPENDENT_PROJECTS, SHOW_PROJECTS } from "@/lib/site";

/*
  The home page, for job applications. One section each, in this order:
  hero        who I am in the first person, the resume and the email
  work        All projects, only while SHOW_PROJECTS is on (lib/site.ts)
  experience  Cloudsight Nexus in three short blocks (data/experience.ts)
  projects    two of my own builds, only while SHOW_INDEPENDENT_PROJECTS is on (data/independent-projects.ts)
  building    two products in progress, only while SHOW_BUILDING is on (data/building.ts)
  stack       every tool once, then what I am learning (data/stack.ts)
  contact     the footer (components/site/SiteFooter.tsx)
*/

/** Set at build time by next.config.ts: the resume button shows only when public/resume.pdf exists.
 *  Until then "Email me" is the primary button. */
const HAS_RESUME = process.env.HAS_RESUME === "1";

/** The text of one work area, with the products and stores it names linked. */
function AreaText({ area }: { area: WorkArea }) {
  const parts: ReactNode[] = [];
  let rest = area.text;
  for (const { label, url, name } of area.links ?? []) {
    const at = rest.indexOf(label);
    if (at < 0) continue;
    parts.push(
      rest.slice(0, at),
      <a key={url} className="link" href={url} aria-label={name} target="_blank" rel="noopener noreferrer">{label}</a>,
    );
    rest = rest.slice(at + label.length);
  }
  return <>{parts}{rest}</>;
}

export default async function Home() {
  const { profile, experience, projects } = await getPortfolioContent();
  const job = experience[0];

  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="grid hero__top">
            <h1 id="hero-h">{profile.title}</h1>
            <p className="hero__role">{profile.badge}</p>
            <div className="hero__intro">
              <p className="lead hero__lead">{profile.description}</p>
              <div className="btn-row">
                {HAS_RESUME && <a className="btn btn--primary" href="/resume.pdf" download="Aneesh_Pissay_Resume.pdf">Download resume</a>}
                <a className={HAS_RESUME ? "btn btn--secondary" : "btn btn--primary"} href={profile.contact.email.href}>Email me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {SHOW_PROJECTS && (
        <section className="section section--ruled" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="grid">
              <h2 className="col-head" id="work-h">All projects</h2>
              <ul className="col-body rows">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a className="project" href={`/work/${p.slug}`}>
                      {p.logo ? <img className="logo" src={p.logo} alt="" width={56} height={56} loading="lazy" /> : null}
                      <div>
                        <h3>{p.title}</h3>
                        <p>{p.description}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="section section--ruled" id="experience" aria-labelledby="experience-h">
        <div className="wrap">
          <div className="grid">
            <div className="col-head">
              <h2 id="experience-h">
                {job.role} at <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a>
              </h2>
              <p className="period">{job.period.replace("–", "to")}</p>
            </div>
            <div className="col-body rows">
              {job.areas.map((a) => (
                <article key={a.title}>
                  <h3>{a.title}</h3>
                  <p><AreaText area={a} /></p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {SHOW_INDEPENDENT_PROJECTS && <section className="section section--ruled" id="projects" aria-labelledby="projects-h">
        <div className="wrap">
          <div className="grid">
            <h2 className="col-head" id="projects-h">Projects</h2>
            <div className="col-body rows">
              {independentProjects.map((p) => (
                <article key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <div className="row-links">
                    <a className="link" href={p.liveUrl} aria-label={`Live site: ${p.name}`} target="_blank" rel="noopener noreferrer">Live site</a>
                    <a className="link" href={p.repoUrl} aria-label={`GitHub: ${p.name}`} target="_blank" rel="noopener noreferrer">GitHub</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>}

      {SHOW_BUILDING && <section className="section bento" id="building" aria-labelledby="building-h">
        <div className="wrap">
          <h2 id="building-h">Currently building</h2>
          <div className="grid">
            {building.slice(0, 2).map((b) => (
              <article className="tile" key={b.name}>
                <img src={b.image} alt={b.imageAlt} width={1280} height={720} loading="lazy" />
                <div className="tile__head">
                  <h3>{b.name}</h3>
                  <span className="chip">In progress</span>
                </div>
                <p>{b.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>}

      <section className="section" id="stack" aria-labelledby="stack-h">
        <div className="wrap">
          <h2 id="stack-h">Stack</h2>
          <dl className="stack-table">
            {[...stack, learning].map((g) => (
              <div className="grid stack-table__row" key={g.name}>
                <dt>{g.name}</dt>
                <dd>
                  <ul>
                    {g.tools.map((t) => (
                      <li className="tech" key={t.label}>
                        <img className="ic" src={`/assets/icons/${t.icon}.svg`} alt="" width={24} height={24} loading="lazy" />
                        {t.label}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
