import { CREDENTIALS, EXPERIENCE, SERVICES, SKILL_GROUPS } from "@/data/profile";
import { T } from "./ModeProvider";

export function Journey() {
  return (
    <section className="section" id="journey" aria-labelledby="journey-h">
      <header className="sec-head">
        <h2 id="journey-h"><T k="journey.title" /></h2>
      </header>
      <ol className="journey">
        {EXPERIENCE.map((x) => (
          <li key={x.role + x.org}>
            <p className="when">{x.when}, {x.place}</p>
            <h3>{x.role}</h3>
            <p className="org">{x.org}</p>
            <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-h">
      <header className="sec-head">
        <h2 id="skills-h"><T k="skills.title" /></h2>
      </header>

      <div className="services">
        {SERVICES.map((s) => (
          <article key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>

      <div className="skill-groups">
        {SKILL_GROUPS.map((g) => (
          <div key={g.group}>
            <h3>{g.group}</h3>
            <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>

      <ul className="creds">
        {CREDENTIALS.map((c) => (
          <li key={c.t}><b>{c.t}</b><span>{c.s}</span></li>
        ))}
      </ul>
    </section>
  );
}
