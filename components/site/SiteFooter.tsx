import type { Profile } from "@/data/profile";
import { SHOW_BUILDING, SHOW_INDEPENDENT_PROJECTS, SHOW_PROJECTS } from "@/lib/site";

/** The closing call on a full field of the accent, then the directory. */
export function SiteFooter({ profile }: { profile: Profile }) {
  const { contact } = profile;
  const contacts = [
    { name: "Email", href: contact.email.href, value: contact.email.label },
    { name: "LinkedIn", href: contact.linkedin.href, value: new URL(contact.linkedin.href).pathname.slice(1) },
    { name: "GitHub", href: contact.github.href, value: new URL(contact.github.href).pathname.slice(1) },
  ];

  return (
    <footer id="contact" aria-labelledby="close-h">
      <div className="closing">
        <div className="wrap">
          <div className="grid">
            <h2 className="col-head" id="close-h">{profile.ctaTitle}</h2>
            <div className="col-body">
              <p className="lead">{profile.ctaSubtitle}</p>
              <ul className="contact-list">
                {contacts.map((c) => (
                  <li key={c.name}>
                    <a href={c.href} rel="noopener noreferrer">
                      <strong>{c.name}</strong> <span>{c.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap directory">
        <div className="grid">
          <div className="col-head">
            <a className="brand" href="/#top">
              <img loading="lazy" src="/logo.svg" alt="" width={28} height={28} />
              {profile.name}
            </a>
            <p className="directory__lede">
              Full stack web and mobile development.
            </p>
          </div>
          <ul className="col-body">
            {SHOW_PROJECTS ? <li><a href="/work">All projects</a></li> : null}
            <li><a href="/#experience">Experience</a></li>
            {SHOW_INDEPENDENT_PROJECTS ? <li><a href="/#projects">Projects</a></li> : null}
            {SHOW_BUILDING ? <li><a href="/#building">Currently building</a></li> : null}
            <li><a href="/#stack">Stack</a></li>
          </ul>
        </div>
        <div className="legal">
          <span>&copy; 2027 {profile.name}</span>
          <span>Product names and logos are trademarks of their owners</span>
        </div>
      </div>
    </footer>
  );
}
