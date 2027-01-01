import { KitScripts } from "@/components/site/KitScripts";
import { building } from "@/data/building";
import { certificates } from "@/data/certificates";
import { learning, stack, type ToolGroup } from "@/data/stack";
import { getPortfolioContent } from "@/lib/content/server";
import { SHOW_PROJECTS } from "@/lib/site";

/*
  The home page, for job applications. One section each, in this order:
  hero        who I am in the first person, the resume, the email, LinkedIn and GitHub
  work        Projects, only while SHOW_PROJECTS is on (lib/site.ts)
  experience  Cloudsight Nexus in three short blocks, on the dark band (data/experience.ts)
  building    two products in progress, a screenshot and its main tools each, no links (data/building.ts)
  stack       every tool once, then what I am learning (data/stack.ts) and the course
              certificates, each opening its PDF (data/certificates.ts)
  contact     the footer (components/site/SiteFooter.tsx)
*/

/** Set at build time by next.config.ts: the resume button shows only when public/resume.pdf exists.
 *  Until then "Email me" is the primary button. */
const HAS_RESUME = process.env.HAS_RESUME === "1";

function ToolRow({ group }: { group: ToolGroup }) {
  return (
    <div className="tools__row">
      <dt>{group.name}</dt>
      <dd>
        <ul className="tech-list">
          {group.tools.map((t) => (
            <li key={t.label}>
              <img className="ic" src={`/assets/icons/${t.icon}.svg`} alt="" width={32} height={32} loading="lazy" />
              {t.label}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

export default async function Home() {
  const { profile, experience, projects } = await getPortfolioContent();
  const job = experience[0];

  return (
    <>
      <section className="hero hero--centred" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__c">
              <p className="pill">
                <span>{profile.badge}</span>
              </p>
              <h1 id="hero-h">{profile.title}</h1>
              <p className="hero__lead">{profile.description}</p>
              <div className="btn-row">
                {HAS_RESUME && <a className="btn btn--primary" href="/resume.pdf" download>Download resume</a>}
                <a className={HAS_RESUME ? "btn btn--secondary" : "btn btn--primary"} href={profile.contact.email.href}>Email me</a>
                <a className="btn btn--secondary" href={profile.contact.linkedin.href} rel="noopener noreferrer">LinkedIn</a>
                <a className="btn btn--secondary" href={profile.contact.github.href} rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {SHOW_PROJECTS && (
        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">Projects</h2>
            </div>
            <div className="work-grid work-grid--home">
              {projects.map((p) => (
                <a key={p.slug} className="card" href={`/work/${p.slug}`}>
                  {p.logo ? <img className="work-logo" src={p.logo} alt="" width={56} height={56} loading="lazy" /> : null}
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section ground-inverse" id="experience" aria-labelledby="experience-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="experience-h">
              {job.role} at {job.company}
            </h2>
            <p>{job.period.replace("–", "to")}</p>
          </div>
          <div className="areas">
            {job.areas.map((a) => (
              <article className="area" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="building" aria-labelledby="building-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="building-h">Currently building</h2>
          </div>
          <div className="builds">
            {building.slice(0, 2).map((b) => (
              <article className="build" key={b.name}>
                <img className="build__shot" src={b.image} alt={b.imageAlt} width={1280} height={720} loading="lazy" />
                <div className="build__head">
                  <h3>{b.name}</h3>
                  <span className="pill">In progress</span>
                </div>
                <p>{b.line}</p>
                <ul className="tags" aria-label={`${b.name} is built with`}>
                  {b.tags.map((t) => <li className="chip" key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="stack" aria-labelledby="stack-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stack-h">Stack</h2>
          </div>
          <dl className="tools">
            {[...stack, learning].map((g) => <ToolRow key={g.name} group={g} />)}
            <div className="tools__row" id="certificates">
              <dt>
                Course certificates
                <span className="tools__note">{certificates.issuer}, {certificates.completed}</span>
              </dt>
              <dd>
                <ul className="certs">
                  {certificates.items.map((c) => (
                    <li key={c.file}>
                      <a href={c.file}>{c.course}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <KitScripts />
    </>
  );
}
