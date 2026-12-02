import { Sheet, TitleBlock } from "./Sheet.jsx";
import { Download } from "./icons.jsx";
import { profile } from "../data/profile.js";
import { sheets, register, skills, sheetNumber } from "../data/projects.js";

function usedIn(match) {
  if (!match.length) return { sheets: [], earlier: false };
  return {
    sheets: sheets
      .map((sheet, i) => ({ sheet, number: i + 1 }))
      .filter(({ sheet }) => match.some((word) => sheet.stack.join(" ").toLowerCase().includes(word))),
    earlier: register.some((row) => match.some((word) => row.stack.toLowerCase().includes(word))),
  };
}

export function StackSheet({ number, total }) {
  return (
    <Sheet id="stack" label="Skills schedule" className="sheet-table">
      <div className="table-body">
        <h2 className="sheet-heading">Skills schedule</h2>
        <p className="table-intro">What I work with. Where a tool appears in a sheet above, the sheet number is linked; a dash means it is not tied to one of them.</p>
        <div className="schedule">
          {skills.map((group) => (
            <section key={group.group} className="schedule-group" aria-label={group.group}>
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => {
                  const used = usedIn(item.match);
                  return (
                    <li key={item.name}>
                      <span>{item.name}</span>
                      <span className="used num">
                        {used.sheets.length === 0 && !used.earlier && <span className="muted" aria-label="Not tied to a sheet">—</span>}
                        {used.sheets.map(({ sheet, number: n }) => (
                          <a key={sheet.slug} href={`#${sheet.slug}`} aria-label={`Used in ${sheet.title}`}>{sheetNumber(n)}</a>
                        ))}
                        {used.earlier && <a href="#register" aria-label="Used in earlier work">06</a>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <TitleBlock title="Skills schedule" scale="1 : 1" rev={__BUILD_REV__} status="Current" number={number} total={total}>
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn">CV <Download /></a>
        <a href="#contact" className="btn btn-primary">Contact</a>
      </TitleBlock>
    </Sheet>
  );
}
