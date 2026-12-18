import { KitScripts } from "@/components/site/KitScripts";
import { getPortfolioContent } from "@/lib/content/server";
import { BUDGETS, LIMITS, PROJECT_TYPES } from "@/lib/contact/form";

/*
  Plan (tasteskill 2.5.1), one line per section at 1440x900. The projects are hidden (lib/site.ts):
  hero        the stack in four groups of real icons, on the lit frame; the effect grain-gradient behind it   icons   1
  approach    the engineering approach as one statement, word-highlight (the dealt moment)     type    1
  experience  Cloudsight Nexus on the dark band: the role left, what was done right                 text    1
  stack       two group cards: a file build, a React tree                                     ui      1
  delivery    two group cards: this site's contact route, a release run                      ui      1
  message     the contact form beside the ways to reach him                                    form    1
  closing     close-type and the directory on the lit ground                                           1
*/

type Tech = { label: string; icon: string };
type Group = { id: string; name: string; tech: Tech[]; alt: string };

/** The stack in four groups; each icon is the technology's own mark (public/assets/icons). React Native's mark is React's. */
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
    alt: "A code editor open on this site's contact endpoint, a Node.js route that validates the form and returns each error to its field",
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

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

/** One group of the stack: its picture on a panel, then its name and its technologies. */
function GroupCard({ g }: { g: Group }) {
  return (
    <article className="card card--open span-6" aria-labelledby={`stack-${g.id}`}>
      <div className="panel panel--top" role="img" aria-label={g.alt}>
        {g.id === "frontend" ? (
          <div className="dg" data-diagram={JSON.stringify(FRONTEND_TREE)} aria-hidden="true" />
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
                  <span className="ui-code__tab"><i className="ui-code__lang">TS</i>contact.ts</span>
                  <span className="ui-spacer"></span>
                  <span className="ui-chip ui-chip--plain ui-code__chip" data-code-chip>200 OK</span>
                </div>
                <pre className="ui-code__pre"><code>
                  <span className="ui-code__ln" data-n="7"><span className="k">export async function</span> <span className="f">POST</span>(request) {"{"}</span>{"\n"}
                  <span className="ui-code__ln" data-n="8">  <span className="k">const</span> form = <span className="k">await</span> request.<span className="f">formData</span>();</span>{"\n"}
                  <span className="ui-code__ln is-mark" data-n="9" data-note="The same checks as the server action.">  <span className="k">const</span> result = <span className="k">await</span> <span className="f">submitContact</span>(form);</span>{"\n"}
                  <span className="ui-code__ln" data-n="10">  <span className="k">if</span> (result.status === <span className="n">&quot;success&quot;</span>)</span>{"\n"}
                  <span className="ui-code__ln" data-n="11">    <span className="k">return</span> Response.<span className="f">json</span>(result);</span>{"\n"}
                  <span className="ui-code__ln" data-n="12">  <span className="c">{"// field errors 400, rate limit 429"}</span></span>{"\n"}
                  <span className="ui-code__ln" data-n="13" data-note="Each error goes back to its own field.">  <span className="k">return</span> Response.<span className="f">json</span>(result, {"{"} status {"}"});</span>{"\n"}
                  <span className="ui-code__ln" data-n="14">{"}"}</span>
                </code></pre>
                <div className="ui-code__hint" data-code-hint><span className="ui-dot"></span><span data-code-text>Validation, honeypot and rate limit run before the mail goes out.</span></div>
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
                  <span className="ui-pipe__msg">Rate-limit the contact form</span>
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
  const renderedAt = String(Date.now());


  return (
    <>
      <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__c">
              <p className="pill">
                <span>{profile.name}</span>
                <span className="muted">5+ years in production</span>
              </p>
              <h1 id="hero-h">Full stack web and mobile developer</h1>
              <p className="hero__lead">{profile.description}</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#contact-form">Get in touch<Arrow /></a>
                <a className="btn btn--secondary" href="#experience">See the experience</a>
              </div>
            </div>
            <div
              className="hero__window"
              data-fx="grain-gradient"
              data-fx-seed="7"
              role="img"
              aria-label={`The stack in four groups: ${GROUPS.map((g) => `${g.name}: ${g.tech.map((t) => t.label).join(", ")}`).join("; ")}`}
            >
              <div className="ly-piece" aria-hidden="true">
                <div className="ui ui-panel hero-stack">
                  {GROUPS.map((g) => (
                    <div className="hero-stack__group" key={g.id}>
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
            Across 5+ years in the industry, work has spanned the full stack: schema design, API contracts,
            component libraries, mobile builds and <strong>release pipelines</strong>. The focus is readable
            code, sensible scaling and finished product experiences.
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

      <section className="section" id="contact-form" aria-labelledby="message-h">
        <div className="wrap">
          <div className="grid fill">
            <div className="span-5 stack-6">
              <h2 id="message-h">Contact</h2>
              <p className="t-lead">
                Tell me about the product, the role or the project. {profile.ctaSubtitle}
              </p>
              <ul className="contact-links">
                <li><a className="link" href={profile.contact.email.href}><img loading="lazy" className="ic ic-24 ic-land" src="/assets/icons/gmail.svg" alt="" width={24} height={19} />{profile.contact.email.label}</a></li>
                <li><a className="link" href={profile.contact.linkedin.href} rel="noopener noreferrer"><img loading="lazy" className="ic ic-24" src="/assets/icons/linkedin.svg" alt="" width={24} height={24} />LinkedIn</a></li>
                <li><a className="link" href={profile.contact.github.href} rel="noopener noreferrer"><img loading="lazy" className="ic ic-24" src="/assets/icons/github.svg" alt="" width={24} height={24} />GitHub</a></li>
              </ul>
            </div>
            <div className="form-panel span-6 start-7">
              <form
                className="form"
                action="/api/contact"
                method="post"
                data-endpoint="/api/contact"
                data-sent="Your message is on its way. I reply to the email you gave."
                data-failed="Not sent. Your words are still here: try again, or email me directly."
                noValidate
              >
                  <div className="field">
                    <label htmlFor="f-name">Name</label>
                    <input id="f-name" name="name" type="text" autoComplete="name" required maxLength={LIMITS.name} aria-describedby="f-name-err" />
                    <p className="field__error" id="f-name-err" hidden>Write the name I should reply to.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={LIMITS.email} aria-describedby="f-email-err" />
                    <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-type">What you need</label>
                    <select id="f-type" name="projectType" required defaultValue="" aria-describedby="f-type-err">
                      <option value="" disabled>Choose one</option>
                      {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <p className="field__error" id="f-type-err" hidden>Choose what you need help with.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-budget">Budget (optional)</label>
                    <select id="f-budget" name="budget" defaultValue="">
                      <option value="">Not given</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                <div className="field field--full">
                  <label htmlFor="f-message">Message</label>
                  <textarea id="f-message" name="message" rows={4} required minLength={LIMITS.messageMin} maxLength={LIMITS.message} aria-describedby="f-message-err"></textarea>
                  <p className="field__error" id="f-message-err" hidden>Write at least {LIMITS.messageMin} characters about what you need.</p>
                </div>
                <div className="field--full" hidden>
                  <label htmlFor="f-website">Website</label>
                  <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <input type="hidden" name="startedAt" value={renderedAt} />
                <div className="btn-row"><button className="btn btn--primary" type="submit">Get in touch</button></div>
                <p className="form__status" role="status" data-form-status></p>
              </form>
            </div>
          </div>
        </div>
      </section>
      <KitScripts />
    </>
  );
}

