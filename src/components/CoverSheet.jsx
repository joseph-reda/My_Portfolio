import { Sheet, TitleBlock } from "./Sheet.jsx";
import { ArrowUpRight, Download } from "./icons.jsx";
import { profile } from "../data/profile.js";
import { sheets, sheetNumber } from "../data/projects.js";

const keyPlan = ["contechdc", "employee", "elharafesh", "dermascan"];

export function CoverSheet({ total }) {
  const plan = keyPlan.map((slug) => {
    const index = sheets.findIndex((s) => s.slug === slug);
    return { sheet: sheets[index], number: index + 1 };
  });
  const [lead, ...rest] = plan;

  return (
    <Sheet id="cover" label="Cover sheet" className="sheet-cover">
      <div className="cover-body">
        <div className="cover-text">
          <h1 className="cover-name">
            <span>Joseph</span> <span>Reda Rizk</span>
          </h1>
          <p className="cover-role">{profile.role}</p>
          <div className="cover-actions">
            <a href="#contact" className="btn btn-primary">Contact <ArrowUpRight /></a>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn">CV <Download /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub <ArrowUpRight /></a>
          </div>
          {profile.about.map((p) => (<p key={p} className="cover-about">{p}</p>))}
        </div>

        <nav className="key-plan" aria-label="Lead projects">
          <a href={`#${lead.sheet.slug}`} className="plan-lead">
            <span className="plan-img"><img src={lead.sheet.views[0].src} alt="" width="1440" height="900" decoding="async" /></span>
            <span className="plan-cap"><i className="num">{sheetNumber(lead.number)}</i> {lead.sheet.title}</span>
          </a>
          <div className="plan-rest">
            {rest.map(({ sheet, number }) => (
              <a key={sheet.slug} href={`#${sheet.slug}`} className="plan-small">
                <span className="plan-img"><img src={sheet.views[0].src} alt="" width="1440" height="900" loading="lazy" decoding="async" /></span>
                <span className="plan-cap"><i className="num">{sheetNumber(number)}</i> {sheet.short}</span>
              </a>
            ))}
          </div>
        </nav>
      </div>

      <TitleBlock
        title="Portfolio"
        scale="React · JavaScript · Tailwind CSS · Node.js"
        rev={__BUILD_REV__}
        status={profile.availability}
        number={0}
        total={total}
      >
        <a href="#contact" className="btn btn-primary">Contact <ArrowUpRight /></a>
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn">CV <Download /></a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub <ArrowUpRight /></a>
      </TitleBlock>
    </Sheet>
  );
}
