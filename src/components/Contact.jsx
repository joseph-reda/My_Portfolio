import { ArrowUpRight, Download } from "./icons.jsx";
import { profile } from "../data/profile.js";

const rows = [
  { label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
  { label: "LinkedIn", value: "linkedin.com/in/joseph-reda", href: profile.linkedin },
  { label: "GitHub", value: "github.com/joseph-reda", href: profile.github },
];

export function Contact() {
  return (
    <section id="contact" className="section wrap contact" aria-labelledby="contact-title">
      <div className="contact-lead">
        <h2 id="contact-title" className="section-title">Hiring, or need a system built?</h2>
        <p className="contact-text">
          I am open to front-end roles and to freelance work, from a website to an internal tool with its own back end. Email is the quickest way to reach me.
        </p>
        <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
      </div>
      <dl className="contact-rows">
        {rows.map((row) => (
          <div key={row.label} className="contact-row">
            <dt>{row.label}</dt>
            <dd>
              <a href={row.href} target="_blank" rel="noopener noreferrer">
                {row.value} <ArrowUpRight />
              </a>
            </dd>
          </div>
        ))}
        <div className="contact-row">
          <dt>CV</dt>
          <dd>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer">
              Open on Google Drive <Download />
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
