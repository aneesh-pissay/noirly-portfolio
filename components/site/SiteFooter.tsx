import type { Profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import { SHOW_PROJECTS } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";

/** footer.closing as footer-statement: the close-type close (row 1), then the directory (row 2). */
export function SiteFooter({ profile, projects }: { profile: Profile; projects: Project[] }) {
  const { contact } = profile;
  return (
    <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{profile.ctaTitle}</h2>
            <p>{profile.ctaSubtitle}</p>
          </div>
          <div className="contact">
            <div className="btn-row">
              <a className="btn btn--primary" href={contact.email.href}>Email me</a>
              <a className="btn btn--secondary" href={contact.linkedin.href} rel="noopener noreferrer">LinkedIn</a>
            </div>
            <CopyEmail email={contact.email.label} />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className={SHOW_PROJECTS ? "span-4 stack-4" : "span-6 stack-4"}>
              <a className="nav__logo" href="/#top">
                <img loading="lazy" className="nav__logo-img" src="/logo.svg" alt="" width={28} height={28} />
                {profile.name} — {profile.role}
              </a>
              <p className="footer__lede">
                Full stack web and mobile development.
              </p>
            </div>
            {SHOW_PROJECTS && <div className="span-2 footer__col">
              <h3>Products</h3>
              <ul>
                {projects.slice(0, 3).map((p) => (
                  <li key={p.slug}><a href={`/work/${p.slug}`}>{p.title.replace("Noirly ", "")}</a></li>
                ))}
              </ul>
            </div>}
            {SHOW_PROJECTS && <div className="span-2 footer__col">
              <h3>More</h3>
              <ul>
                {projects.slice(3).map((p) => (
                  <li key={p.slug}><a href={`/work/${p.slug}`}>{p.title.replace("Noirly ", "")}</a></li>
                ))}
              </ul>
            </div>}
            <div className={SHOW_PROJECTS ? "span-2 footer__col" : "span-3 footer__col"}>
              <h3>Site</h3>
              <ul>
                {SHOW_PROJECTS && <li><a href="/work">All projects</a></li>}
                <li><a href="/#experience">Experience</a></li>
                <li><a href="/#building">Currently building</a></li>
                <li><a href="/#stack">Stack</a></li>
              </ul>
            </div>
            <div className={SHOW_PROJECTS ? "span-2 footer__col" : "span-3 footer__col"}>
              <h3>Elsewhere</h3>
              <ul>
                <li><a href={contact.linkedin.href} rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href={contact.github.href} rel="noopener noreferrer">GitHub</a></li>
                <li><a href={contact.email.href}>Email</a></li>
                <li><a href="/projects/noirly-messenger/privacy-policy">Noirly Messenger privacy policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              &copy; {new Date().getFullYear()} {profile.name}
            </span>
            <span>Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
