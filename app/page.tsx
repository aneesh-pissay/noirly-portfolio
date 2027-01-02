import type { ReactNode } from "react";
import { getPortfolioContent } from "@/lib/content/server";

/** Set at build time by next.config.ts: the resume button shows only when public/resume.pdf exists. */
const HAS_RESUME = process.env.HAS_RESUME === "1";

type Tech = { label: string; icon: string };
type Group = { name: string; tech: Tech[] };

/** The hero's table. Each icon is the technology's own mark (public/assets/icons); React Native's mark is React's.
 *  The line icons (ui-*) stand in where a technique has no mark; Bedrock takes the AWS mark. */
const GROUPS = {
  languages: {
    name: "Languages for web apps",
    tech: [
      { label: "HTML", icon: "html-5" },
      { label: "CSS", icon: "css" },
      { label: "JavaScript", icon: "javascript" },
      { label: "TypeScript", icon: "typescript" },
    ],
  },
  frontend: {
    name: "React for web and mobile apps",
    tech: [
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "nextjs" },
      { label: "React Native", icon: "react" },
    ],
  },
  ai: {
    name: "AI engineering",
    tech: [
      { label: "Vercel AI SDK", icon: "vercel" },
      { label: "Claude API", icon: "claude" },
      { label: "RAG", icon: "ui-file-search" },
      { label: "MCP", icon: "mcp" },
    ],
  },
  aiInfrastructure: {
    name: "AI infrastructure",
    tech: [
      { label: "Amazon Bedrock", icon: "aws" },
      { label: "MongoDB Vector Search", icon: "mongodb" },
      { label: "AI Agents", icon: "ui-bot" },
      { label: "LLM Evals", icon: "ui-list-checks" },
    ],
  },
  backend: {
    name: "Node.js backend and API",
    tech: [
      { label: "Node.js", icon: "nodejs" },
      { label: "MongoDB", icon: "mongodb" },
    ],
  },
  delivery: {
    name: "Cloud and delivery",
    tech: [
      { label: "Docker", icon: "docker" },
      { label: "CI/CD", icon: "github-actions" },
      { label: "AWS", icon: "aws" },
    ],
  },
} satisfies Record<string, Group>;

const FILES = [
  { icon: "html-5", label: "index.html", note: "HTML" },
  { icon: "css", label: "styles.css", note: "CSS" },
  { icon: "javascript", label: "app.js", note: "JavaScript" },
  { icon: "typescript", label: "types.ts", note: "TypeScript" },
];

const RELEASE = [
  { icon: "git", label: "Checkout", command: "git fetch --depth 1" },
  { icon: "github-actions", label: "Install", command: "npm ci" },
  { icon: "jest", label: "Test", command: "npx jest" },
  { icon: "docker", label: "Build", command: "docker build ." },
  { icon: "aws", label: "Deploy", command: "aws ecs deploy" },
];

type Branch = Tech & { gives: string };

function Icon({ name }: { name: string }) {
  return <img className="ic" src={`/assets/icons/${name}.svg`} alt="" width={24} height={24} />;
}

/** One bento tile: what it is, then its picture. */
function Tile({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <article className={wide ? "tile tile--wide" : "tile"}>
      <h3>{title}</h3>
      <div className="tile__figure">{children}</div>
    </article>
  );
}

function Tree({ root, branches }: { root: Tech; branches: Branch[] }) {
  return (
    <div className="tree">
      <p className="tree__node tree__root"><Icon name={root.icon} />{root.label}</p>
      <ul className="tree__branches">
        {branches.map((b) => (
          <li key={b.label}>
            <span className="tree__node"><Icon name={b.icon} />{b.label}</span>
            <span className="tree__leaf">{b.gives}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** This site's own logo endpoint (app/api/project-logo/route.ts), shortened. */
function LogoRoute() {
  return (
    <>
      <code className="code__file">app/api/project-logo/route.ts</code>
      <pre className="code"><span data-n="1"><b className="k">export async function</b> GET(request) {"{"}</span>
        <span data-n="2">{"  "}<b className="k">const</b> url = resolveProjectLogoUrl(src, origin);</span>
        <span data-n="3">{"  "}<b className="k">if</b> (!isAllowedProjectLogoUrl(url, origin))</span>
        <span data-n="4">{"    "}<b className="k">return new</b> Response(&quot;URL not allowed&quot;, {"{"} status {"}"});</span>
        <span data-n="5">{"  "}<b className="k">const</b> logo = <b className="k">await</b> fetch(url);</span>
        <span data-n="6">{"  "}<i className="c">{"// not an SVG: 415"}</i></span>
        <span data-n="7">{"  "}<b className="k">return new</b> Response(<b className="k">await</b> logo.text(), {"{"} headers {"}"});</span>
        <span data-n="8">{"}"}</span></pre>
    </>
  );
}

function BentoHead({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="grid bento__head">
      <h2 className="col-head" id={id}>{title}</h2>
      <p className="col-body lead muted">{children}</p>
    </div>
  );
}

export default async function Home() {
  const { profile, experience } = await getPortfolioContent();
  const job = experience[0];

  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="grid hero__top">
            <h1 id="hero-h">{profile.title}</h1>
            <p className="hero__role">{profile.badge}</p>
            <div className="hero__intro">
              <p className="lead">{profile.description}</p>
              <div className="btn-row">
                <a className="btn" href="#experience">See the experience</a>
                {HAS_RESUME && <a className="btn btn--secondary" href="/resume.pdf" download>Download resume</a>}
              </div>
            </div>
          </div>
          <dl className="stack-table">
            {Object.values(GROUPS).map((g) => (
              <div className="grid stack-table__row" key={g.name}>
                <dt>{g.name}</dt>
                <dd>
                  <ul>
                    {g.tech.map((t) => (
                      <li className="tech" key={t.label}><Icon name={t.icon} />{t.label}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--ruled" id="approach" aria-labelledby="approach-h">
        <div className="wrap">
          <div className="grid">
            <h2 className="col-head" id="approach-h">{profile.aboutTitle}</h2>
            <p className="col-body statement">{profile.aboutBio}</p>
          </div>
        </div>
      </section>

      <section className="section section--ruled" id="experience" aria-labelledby="experience-h">
        <div className="wrap">
          <div className="grid">
            <div className="col-head">
              <h2 id="experience-h">{job.role} at {job.company.replace(" Inc.", "")}</h2>
              <p className="period">{job.period.replace("–", "to")}</p>
            </div>
            <ul className="col-body rows">
              {job.achievements.map((a) => <li key={a}>{a.replace("Full Stack", "full stack")}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <div className="bento">
        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <BentoHead id="stack-h" title="The stack">{profile.stackSubtitle}.</BentoHead>
            <div className="grid">
              <Tile title={GROUPS.languages.name}>
                <ul className="spec">
                  {FILES.map((f) => (
                    <li key={f.label}><Icon name={f.icon} /><code>{f.label}</code><span className="spec__note">{f.note}</span></li>
                  ))}
                </ul>
              </Tile>
              <Tile title={GROUPS.frontend.name} wide>
                <Tree
                  root={{ label: "React", icon: "react" }}
                  branches={[
                    { label: "Next.js", icon: "nextjs", gives: "Web app" },
                    { label: "React Native", icon: "react", gives: "iOS and Android" },
                  ]}
                />
              </Tile>
            </div>
          </div>
        </section>

        <section className="section" id="delivery" aria-labelledby="delivery-h">
          <div className="wrap">
            <BentoHead id="delivery-h" title="Backend and delivery">The API, its tests and the release.</BentoHead>
            <div className="grid">
              <Tile title={GROUPS.backend.name} wide><LogoRoute /></Tile>
              <Tile title={GROUPS.delivery.name}>
                <ul className="spec">
                  {RELEASE.map((s) => (
                    <li key={s.label}><Icon name={s.icon} /><span>{s.label}</span><code className="spec__note">{s.command}</code></li>
                  ))}
                </ul>
              </Tile>
            </div>
          </div>
        </section>

        <section className="section" id="ai" aria-labelledby="ai-h">
          <div className="wrap">
            <BentoHead id="ai-h" title="AI systems">Retrieval, agents and evals.</BentoHead>
            <div className="grid">
              <Tile title={GROUPS.ai.name}>
                <Tree
                  root={{ label: "Vercel AI SDK", icon: "vercel" }}
                  branches={[
                    { label: "Claude API", icon: "claude", gives: "Streamed answers" },
                    { label: "RAG", icon: "ui-file-search", gives: "Retrieved context" },
                    { label: "MCP", icon: "mcp", gives: "Tool calls" },
                  ]}
                />
              </Tile>
              <Tile title={GROUPS.aiInfrastructure.name} wide>
                <Tree
                  root={{ label: "AI agents", icon: "ui-bot" }}
                  branches={[
                    { label: "Amazon Bedrock", icon: "aws", gives: "Models" },
                    { label: "MongoDB Vector Search", icon: "mongodb", gives: "Context" },
                    { label: "LLM evals", icon: "ui-list-checks", gives: "Scored answers" },
                  ]}
                />
              </Tile>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
