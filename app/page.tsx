import { KitScripts } from "@/components/site/KitScripts";
import { getPortfolioContent } from "@/lib/content/server";

/*
  Plan (tasteskill 2.5.1), one line per section at 1440x900. The projects are hidden (lib/site.ts):
  hero        the stack in five groups of real icons, on the lit frame; the effect grain-gradient behind it   icons   1
  approach    the engineering approach as one statement, word-highlight (the dealt moment)     type    1
  experience  Cloudsight Nexus on the dark band: the role left, what was done right                 text    1
  stack       two group cards: a file build, a React tree                                     ui      1
  delivery    two group cards: this site's logo route, a release run                         ui      1
  ai          two group cards: a tree each, the AI features and what they run on              ui      1
  closing     close-type and the directory on the lit ground                                           1
*/

/** Set at build time by next.config.ts: the resume button shows only when public/resume.pdf exists. */
const HAS_RESUME = process.env.HAS_RESUME === "1";

type Tech = { label: string; icon: string };
type Group = { id: string; name: string; tech: Tech[]; alt: string };

/** The web, mobile, backend and delivery groups; each icon is the technology's own mark (public/assets/icons). React Native's mark is React's. */
const GROUPS: Group[] = [
  {
    id: "languages",
    name: "Languages for web apps",
    tech: [
      { label: "HTML", icon: "html-5" },
      { label: "CSS", icon: "css" },
      { label: "JavaScript", icon: "javascript" },
      { label: "TypeScript", icon: "typescript" },
    ],
    alt: "A build reading four source files: index.html, styles.css, app.js and types.ts",
  },
  {
    id: "frontend",
    name: "React for web and mobile apps",
    tech: [
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "nextjs" },
      { label: "React Native", icon: "react" },
    ],
    alt: "React branching into Next.js for the web and React Native for iOS and Android",
  },
  {
    id: "backend",
    name: "Node.js backend and API",
    tech: [
      { label: "Node.js", icon: "nodejs" },
      { label: "MongoDB", icon: "mongodb" },
    ],
    alt: "A code editor open on this site's logo endpoint, a Node.js route that checks the address and returns the SVG",
  },
  {
    id: "delivery",
    name: "Cloud and delivery",
    tech: [
      { label: "Docker", icon: "docker" },
      { label: "CI/CD", icon: "github-actions" },
      { label: "AWS", icon: "aws" },
    ],
    alt: "A release pipeline run: checkout, install and tests, then a Docker build and a deploy to AWS",
  },
];

/** The AI groups. The line icons (ui-*) stand in where a technique has no mark of its own; Bedrock takes the AWS mark. */
const AI_GROUPS: Group[] = [
  {
    id: "ai",
    name: "AI engineering",
    tech: [
      { label: "Vercel AI SDK", icon: "vercel" },
      { label: "Claude API", icon: "claude" },
      { label: "RAG", icon: "ui-file-search" },
      { label: "MCP", icon: "mcp" },
    ],
    alt: "The Vercel AI SDK branching into the Claude API for streamed answers, RAG for retrieved context and MCP for tool calls",
  },
  {
    id: "ai-infrastructure",
    name: "AI infrastructure",
    tech: [
      { label: "Amazon Bedrock", icon: "aws" },
      { label: "MongoDB Vector Search", icon: "mongodb" },
      { label: "AI Agents", icon: "ui-bot" },
      { label: "LLM Evals", icon: "ui-list-checks" },
    ],
    alt: "AI agents branching into Amazon Bedrock for models, MongoDB Vector Search for context and LLM evals for scored answers",
  },
];

/** The hero's five groups: the AI group sits after React, before the backend. */
const HERO_GROUPS: Group[] = [...GROUPS.slice(0, 2), AI_GROUPS[0], ...GROUPS.slice(2)];

/** One line icon per achievement, in the order data/experience.ts lists them. */
const XP_ICONS = ["layers", "server", "component", "shield-check", "cloud-upload", "gauge"];

const FRONTEND_TREE = {
  layout: "tree",
  alt: "React branching into Next.js for the web and React Native for iOS and Android",
  root: {
    label: "React",
    icon: "react",
    children: [
      { label: "Next.js", icon: "nextjs", children: [{ label: "Web app", done: true }] },
      { label: "React Native", icon: "react", children: [{ label: "iOS", done: true }, { label: "Android", done: true }] },
    ],
  },
};

const AI_TREE = {
  layout: "tree",
  alt: AI_GROUPS[0].alt,
  root: {
    label: "Vercel AI SDK",
    icon: "vercel",
    children: [
      { label: "Claude API", icon: "claude", children: [{ label: "Streamed answers", done: true }] },
      { label: "RAG", icon: "ui:file-search", children: [{ label: "Retrieved context", done: true }] },
      { label: "MCP", icon: "mcp", children: [{ label: "Tool calls", done: true }] },
    ],
  },
};

const AI_INFRASTRUCTURE_TREE = {
  layout: "tree",
  alt: AI_GROUPS[1].alt,
  root: {
    label: "AI agents",
    icon: "ui:bot",
    children: [
      { label: "Bedrock", icon: "aws", children: [{ label: "Models", done: true }] },
      { label: "Vector Search", icon: "mongodb", children: [{ label: "Context", done: true }] },
      { label: "LLM evals", icon: "ui:list-checks", children: [{ label: "Scored answers", done: true }] },
    ],
  },
};

/** The groups drawn as a diagram; the others draw their own panel in GroupCard. */
const TREES: Record<string, object> = {
  frontend: FRONTEND_TREE,
  ai: AI_TREE,
  "ai-infrastructure": AI_INFRASTRUCTURE_TREE,
};

/** One group of the stack: its picture on a panel, then its name and its technologies. */
function GroupCard({ g }: { g: Group }) {
  return (
    <article className="card card--open span-6" aria-labelledby={`stack-${g.id}`}>
      <div className="panel panel--top" role="img" aria-label={g.alt}>
        {TREES[g.id] ? (
          <div className="dg" data-diagram={JSON.stringify(TREES[g.id])} aria-hidden="true" />
        ) : (
        <div className="stage stage--fade-b">
          <div className="at-rise fit" style={{ ["--ax" as string]: "max(24px, 50% - 260px)", ["--ay" as string]: "max(32px, 50% - 190px)", ["--fit-max" as string]: "520px" }} aria-hidden="true">
            {g.id === "languages" && (
              <div className="ui ui-files" data-ui="files" data-reading="Building {n} of {total}">
                <div className="ui-files__status"><span className="ui-dot"></span><span data-files-status>4 files built</span></div>
                <ul className="ui-files__grid">
                  {[
                    { name: "index.html", kind: "HTML", icon: "html-5" },
                    { name: "styles.css", kind: "CSS", icon: "css" },
                    { name: "app.js", kind: "JavaScript", icon: "javascript" },
                    { name: "types.ts", kind: "TypeScript", icon: "typescript" },
                  ].map((f) => (
                    <li className="ui-file is-done" key={f.name}>
                      <span className="ui-file__icon"><img src={`/assets/icons/${f.icon}.svg`} alt="" /></span>
                      <span className="ui-file__name">{f.name}</span>
                      <span className="ui-file__kind">{f.kind}</span>
                      <span className="ui-file__bar"><i></i></span>
                      <span className="ui-file__check"></span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {g.id === "backend" && (
              <div className="ui ui-panel ui-code" data-ui="code">
                <div className="ui-code__tabs">
                  <span className="ui-code__tab is-on"><i className="ui-code__lang">TS</i>route.ts</span>
                  <span className="ui-code__tab"><i className="ui-code__lang">TS</i>project-logo-url.ts</span>
                  <span className="ui-spacer"></span>
                  <span className="ui-chip ui-chip--plain ui-code__chip" data-code-chip>200 OK</span>
                </div>
                <pre className="ui-code__pre"><code>
                  <span className="ui-code__ln" data-n="7"><span className="k">export async function</span> <span className="f">GET</span>(request) {"{"}</span>{"\n"}
                  <span className="ui-code__ln" data-n="8">  <span className="k">const</span> url = <span className="f">resolveProjectLogoUrl</span>(src, origin);</span>{"\n"}
                  <span className="ui-code__ln is-mark" data-n="9" data-note="Only logos from known hosts are fetched.">  <span className="k">if</span> (!<span className="f">isAllowedProjectLogoUrl</span>(url, origin))</span>{"\n"}
                  <span className="ui-code__ln" data-n="10">    <span className="k">return new</span> <span className="f">Response</span>(<span className="n">&quot;URL not allowed&quot;</span>, {"{"} status {"}"});</span>{"\n"}
                  <span className="ui-code__ln" data-n="11">  <span className="k">const</span> logo = <span className="k">await</span> <span className="f">fetch</span>(url);</span>{"\n"}
                  <span className="ui-code__ln" data-n="12">  <span className="c">{"// not an SVG: 415"}</span></span>{"\n"}
                  <span className="ui-code__ln" data-n="13" data-note="Browsers keep the logo for an hour.">  <span className="k">return new</span> <span className="f">Response</span>(<span className="k">await</span> logo.<span className="f">text</span>(), {"{"} headers {"}"});</span>{"\n"}
                  <span className="ui-code__ln" data-n="14">{"}"}</span>
                </code></pre>
                <div className="ui-code__hint" data-code-hint><span className="ui-dot"></span><span data-code-text>The address is checked before anything is fetched.</span></div>
              </div>
            )}
            {g.id === "delivery" && (
              <div className="ui ui-panel ui-pipe" data-ui="pipeline-board">
                <div className="ui-pipe__head">
                  <svg className="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5" /><circle cx="4.5" cy="12.5" r="1.5" /><circle cx="11.5" cy="5" r="1.5" /><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" /></svg>
                  <span className="ui-pipe__repo">web/api</span><i className="ui-pipe__slash">/</i><code className="ui-pipe__ref">main</code>
                  <span className="ui-pipe__run">#212</span>
                  <span className="ui-spacer"></span>
                  <span className="ui-pipe__total"><svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5" /><path d="M8 5.5v3l2 1.25M6.5 1.75h3" /></svg><span data-pipe-total>1m 18s</span></span>
                  <span className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip data-done="Passed">Running</span>
                </div>
                <div className="ui-pipe__commit">
                  <span className="ui-avatar" data-tone="4">AP</span>
                  <span className="ui-pipe__msg">Add the project logo route</span>
                  <code className="ui-pipe__sha">7c2e0b4</code>
                  <button className="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" type="button" tabIndex={-1} data-pipe-btn data-done="Re-run">Cancel</button>
                </div>
                <ol className="ui-pipe__steps">
                  {[
                    { step: "checkout", name: "Checkout", icon: "/assets/icons/git.svg", cmd: "git fetch --depth 1", cls: "is-done", time: "3s" },
                    { step: "install", name: "Install", icon: "/assets/ui/icons/npm.svg", cmd: "npm ci", cls: "is-done", time: "31s" },
                    { step: "test", name: "Test", icon: "/assets/icons/jest.svg", cmd: "npx jest", cls: "is-run", time: "22s", done: "48s" },
                    { step: "build", name: "Build", icon: "/assets/icons/docker.svg", cmd: "docker build .", cls: "", time: "Queued", done: "1m 04s" },
                    { step: "deploy", name: "Deploy", icon: "/assets/icons/aws.svg", cmd: "aws ecs deploy", cls: "", time: "Queued", done: "36s" },
                  ].map((s) => (
                    <li key={s.step} className={`ui-pipe__step ${s.cls}`.trim()} data-step={s.step} style={s.cls === "is-run" ? { ["--k" as string]: 0.6 } : undefined}>
                      <span className="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span>
                      <span className="ui-pipe__name"><span className="ui-pipe__tool" aria-hidden="true"><img src={s.icon} alt="" width={16} height={16} /></span><span className="ui-pipe__nm">{s.name}</span></span>
                      <code className="ui-pipe__cmd">{s.cmd}</code>
                      <span className="ui-pipe__time" data-time={s.done}>{s.time}</span>
                      <span className="ui-pipe__bar"><i></i></span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
        )}
      </div>
      <h3 id={`stack-${g.id}`}>{g.name}</h3>
      <ul className="tech-list">
        {g.tech.map((t) => (
          <li key={t.label}><img className="ic ic-24" src={`/assets/icons/${t.icon}.svg`} alt="" width={24} height={24} loading="lazy" />{t.label}</li>
        ))}
      </ul>
    </article>
  );
}

export default async function Home() {
  const { profile, experience } = await getPortfolioContent();
  const job = experience[0];

  return (
    <>
      <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__c">
              <p className="pill">
                <span>{profile.badge}</span>
              </p>
              <h1 id="hero-h">{profile.title}</h1>
              <p className="hero__lead">{profile.description}</p>
              <div className="btn-row">
                <a className="btn btn--secondary" href="#experience">See the experience</a>
                {HAS_RESUME && <a className="btn btn--secondary" href="/resume.pdf" download>Download resume</a>}
              </div>
            </div>
            <div
              className="hero__window"
              data-fx="grain-gradient"
              data-fx-seed="7"
              role="img"
              aria-label={`The stack in five groups: ${HERO_GROUPS.map((g) => `${g.name}: ${g.tech.map((t) => t.label).join(", ")}`).join("; ")}`}
            >
              <div className="ly-piece" aria-hidden="true">
                <div className="ui ui-panel hero-stack">
                  {HERO_GROUPS.map((g) => (
                    <div className="hero-stack__group" key={g.id} data-group={g.id}>
                      <p className="hero-stack__name">{g.name}</p>
                      <ul className="hero-stack__list">
                        {g.tech.map((t) => (
                          <li key={t.label}>
                            <img className="ic" src={`/assets/icons/${t.icon}.svg`} alt="" width={32} height={32} />
                            <span>{t.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section statement" id="approach" data-moment="word-highlight" aria-label={profile.aboutTitle}>
        <div className="wrap">
          <p className="t-label">{profile.aboutTitle}</p>
          <p className="mo-wh__text">
            Across 5+ years in the industry, work has spanned the full stack — schema design, API contracts,
            component libraries, mobile builds, LLM workflows, and <strong>release pipelines</strong>. The focus
            is readable code, measurable reliability, and polished product experiences.
          </p>
        </div>
      </section>

      <section className="section ground-inverse" id="experience" aria-labelledby="experience-h">
        <div className="wrap">
          <div className="grid fill">
            <div className="span-5 stack-6">
              <h2 id="experience-h">
                {job.role} at {job.company.replace(" Inc.", "")}
              </h2>
              <p className="t-lead muted">{job.period.replace("–", "to")}</p>
            </div>
            <ul className="xp-list span-6 start-7">
              {job.achievements.map((a, i) => (
                <li key={a}>
                  <span className="xp-list__ic" aria-hidden="true" style={{ ["--ic" as string]: `url(/assets/icons/ui/ui-${XP_ICONS[i % XP_ICONS.length]}.svg)` }} />
                  <span>{a.replace("Full Stack", "full stack")}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="stack" aria-labelledby="stack-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stack-h">
              The stack. <span className="muted">{profile.stackSubtitle}.</span>
            </h2>
          </div>
          <div className="grid stack-groups">
            {GROUPS.slice(0, 2).map((g) => <GroupCard key={g.id} g={g} />)}
          </div>
        </div>
      </section>

      <section className="section" id="delivery" aria-labelledby="delivery-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="delivery-h">
              Backend and delivery. <span className="muted">The API, its tests and the release.</span>
            </h2>
          </div>
          <div className="grid stack-groups">
            {GROUPS.slice(2).map((g) => <GroupCard key={g.id} g={g} />)}
          </div>
        </div>
      </section>

      <section className="section" id="ai" aria-labelledby="ai-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ai-h">
              AI systems. <span className="muted">Retrieval, agents and evals.</span>
            </h2>
          </div>
          <div className="grid stack-groups">
            {AI_GROUPS.map((g) => <GroupCard key={g.id} g={g} />)}
          </div>
        </div>
      </section>

      <KitScripts />
    </>
  );
}

