import { Sheet, TitleBlock } from "./Sheet.jsx";
import { ArrowUpRight, Download } from "./icons.jsx";
import { profile } from "../data/profile.js";
import photo from "../assets/me/joseph.webp";

const rows = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
  { label: "LinkedIn", value: "linkedin.com/in/joseph-reda", href: profile.linkedin },
  { label: "GitHub", value: "github.com/joseph-reda", href: profile.github },
];

export function ContactSheet({ number, total }) {
  return (
    <Sheet id="contact" label="Contact" className="sheet-contact">
      <div className="contact-body">
        <figure className="portrait">
          <img src={photo} alt="Joseph Reda Rizk" width="900" height="1056" loading="lazy" decoding="async" />
        </figure>
        <div className="contact-text">
          <h2 className="sheet-heading">Let’s work on the next sheet</h2>
          <p className="table-intro">
            I am looking for a front-end role, and I take freelance projects: websites, dashboards and internal systems. Write to me and I will answer.
          </p>
          <dl className="contact-rows">
            {rows.map((row) => (
              <div key={row.label} className="contact-row">
                <dt>{row.label}</dt>
                <dd>
                  <a href={row.href} target={row.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">
                    <span>{row.value}</span> <ArrowUpRight />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <TitleBlock title="Contact" scale={profile.place} rev={__BUILD_REV__} status={profile.availability} number={number} total={total}>
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open CV <Download /></a>
      </TitleBlock>
    </Sheet>
  );
}
