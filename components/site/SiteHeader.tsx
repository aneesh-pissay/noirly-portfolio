import type { Profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import { SHOW_PROJECTS } from "@/lib/site";
import { ThemeControl } from "./ThemeControl";

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** nav-centre: the logo on the left line, the words in the middle, the main action on the right line.
 *  The Work menu and the Identity link show only while the projects are shown (lib/site.ts). */
export function SiteHeader({ profile, projects }: { profile: Profile; projects: Project[] }) {
  const half = Math.ceil(projects.length / 2);
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="/#top">
          <img className="nav__logo-img" src="/logo.svg" alt="" width={28} height={28} />
          {profile.name}
        </a>
        <nav className="nav__links" aria-label="Main">
          {SHOW_PROJECTS && <div className="nav__item">
            <a className="nav__link" href="/#work">Work <Chev /></a>
            <div className="nav__menu">
              <div className="wrap grid">
                {[projects.slice(0, half), projects.slice(half)].map((group, i) => (
                  <div className="menu-col span-3" key={i}>
                    <p className="t-label">{i === 0 ? "Team apps" : "More products"}</p>
                    {group.map((p) => (
                      <a key={p.slug} href={`/work/${p.slug}`}>
                        {p.title}
                        <span>{p.type}</span>
                      </a>
                    ))}
                  </div>
                ))}
                <div className="menu-col span-3">
                  <p className="t-label">Everything</p>
                  <a href="/work">
                    All projects<span>Case studies and live links</span>
                  </a>
                </div>
              </div>
            </div>
          </div>}
          {SHOW_PROJECTS && <div className="nav__item"><a className="nav__link" href="/#identity">Identity</a></div>}
          {!SHOW_PROJECTS && <div className="nav__item"><a className="nav__link" href="/#approach">Approach</a></div>}
          <div className="nav__item"><a className="nav__link" href="/#experience">Experience</a></div>
          <div className="nav__item"><a className="nav__link" href="/#stack">Stack</a></div>
        </nav>
        <div className="nav__actions">
          <ThemeControl />
          <a className="btn btn--primary" href="/#contact-form">Get in touch</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
