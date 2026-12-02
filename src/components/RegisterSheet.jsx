import { Sheet, TitleBlock } from "./Sheet.jsx";
import { ArrowUpRight } from "./icons.jsx";
import { profile } from "../data/profile.js";
import { register } from "../data/projects.js";

export function RegisterSheet({ number, total }) {
  return (
    <Sheet id="register" label="Register of earlier work" className="sheet-table">
      <div className="table-body">
        <h2 className="sheet-heading">Earlier work</h2>
        <p className="table-intro">Ten smaller builds, kept as a register: each has a live version and, where public, its source.</p>
        <table className="register">
          <thead>
            <tr><th scope="col">Ref</th><th scope="col">Drawing</th><th scope="col">Built with</th><th scope="col">Year</th><th scope="col">Links</th></tr>
          </thead>
          <tbody>
            {register.map((row, i) => (
              <tr key={row.title}>
                <td className="num" data-label="Ref">R-{String(i + 1).padStart(2, "0")}</td>
                <th scope="row" data-label="Drawing">{row.title}</th>
                <td data-label="Built with">{row.stack}</td>
                <td className="num" data-label="Year">{row.year}</td>
                <td data-label="Links" className="links">
                  <a href={row.live} target="_blank" rel="noopener noreferrer" aria-label={`${row.title}, live`}>Live <ArrowUpRight /></a>
                  {row.repo ? (
                    <a href={row.repo} target="_blank" rel="noopener noreferrer" aria-label={`${row.title}, source`}>Source <ArrowUpRight /></a>
                  ) : (<span className="muted">Source private</span>)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TitleBlock title="Earlier work" scale="React · JavaScript · Bootstrap" rev="2024–2026" status="Archive" number={number} total={total}>
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn">All repositories <ArrowUpRight /></a>
      </TitleBlock>
    </Sheet>
  );
}
