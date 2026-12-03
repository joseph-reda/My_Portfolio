import portrait from "../assets/me/joseph.webp";
import { profile } from "../data/profile.js";
import { skills } from "../data/projects.js";

export function About() {
  return (
    <section id="about" className="section wrap about" aria-labelledby="about-title">
      <img
        src={portrait}
        alt={`Portrait of ${profile.name}.`}
        className="portrait"
        width="900"
        height="1056"
        loading="lazy"
        decoding="async"
      />
      <div className="about-copy">
        <h2 id="about-title" className="section-title">About</h2>
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="about-text">{paragraph}</p>
        ))}
        <div className="skills">
          {skills.map((group) => (
            <section key={group.group} aria-label={group.group} className="skill-group">
              <h3 className="minor-heading">{group.group}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
