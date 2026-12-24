import { profile, certificates, features, academic, skills } from "./data";
import ThemeButton from "./theme";

const mail = "mailto:" + profile.email;

// [section cha naav, icon cha SVG path]
const icons = [
  ["Home", "M3 11l9-8 9 8M5 10v10h14V10"],
  ["About", "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6"],
  ["Skills", "M8 7l-5 5 5 5M16 7l5 5-5 5"],
  ["Work", "M3 8h18v12H3zM9 8V4h6v4"],
  ["Projects", "M3 6h7l2 2h9v11H3z"],
  ["Education", "M2 9l10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6"],
  ["Contact", "M3 6h18v12H3zM3 7l9 7 9-7"],
];

function Section({ id, title, children }) {
  return <section id={id}><h2>{title}</h2>{children}</section>;
}

export default function Home() {
  return (
    <>
      <nav className="rail">
        {icons.map(([name, d]) => (
          <a key={name} href={"#" + name.toLowerCase()} aria-label={name} title={name}>
            <svg viewBox="0 0 24 24"><path d={d} /></svg>
          </a>
        ))}
        <ThemeButton />
      </nav>
      <main>
        <div className="hero" id="home">
          <div>
            <p className="role">Frontend developer</p>
            <h1>Dipak<br />Indulkar</h1>
            <p>I build data-driven web applications with React.js and Next.js.</p>
            <a className="btn" href="#work">View my work</a> <a className="btn line" href={mail}>Email me</a>
            {profile.resume && <a className="btn line" href={profile.resume} download>Download resume</a>}
          </div>
          <div className="orbit" aria-hidden="true">
            {/* pratyek chip vartulavar: --i mule tyacha kon tharto */}
            <div className="ring">
              {["React", "Next.js", "JavaScript", "CSS3", "REST API", "Git"].map((t, i) => (
                <span key={t} style={{ "--i": i }}><em>{t}</em></span>
              ))}
            </div>
            <div className="core">{profile.photo ? <img src={profile.photo} alt="" /> : "DI"}</div>
          </div>
        </div>
        <Section id="about" title="About me">
          <p>I’m a frontend developer who spent four years at Infosys building responsive, reusable interfaces and connecting them to REST APIs.</p>
          <div className="grid">
            {[["Based in", "Kolhapur, Maharashtra"], ["Main stack", "React.js and Next.js"], ["Open to", "Frontend developer roles"]].map(([k, v]) => (
              <div className="card" key={k}><small>{k}</small><br /><b>{v}</b></div>
            ))}
          </div>
        </Section>
        <Section id="skills" title="Skills">
          <div className="grid">
            {Object.entries(skills).map(([group, list]) => (
              <div className="card" key={group}>
                <h3><i>{group[0]}</i>{group}</h3>
                <div className="pills">{list.map((x) => <span key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="work" title="Experience">
          <div className="card">
            <h3>Senior System Engineer</h3>
            <p>Infosys Limited · March 2022 to March 2026</p>
            <ul className="checks">{features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </Section>
        <Section id="projects" title="Projects">
          <div className="grid">
            {[{ name: "Energy Management System", about: "Web application for monitoring, analysing and managing electricity usage.", tech: "React.js, Next.js, JavaScript, REST APIs" }, ...academic].map((p) => (
              <article className="card" key={p.name}>
                <h3><i>{p.name[0]}</i>{p.name}</h3>
                <p>{p.about}</p>
                <div className="pills">{p.tech.split(", ").map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </Section>
        <Section id="education" title="Education">
          <div className="grid">
            <div className="card"><h3>B.Tech</h3><p>Yashoda Technical Campus, Satara (DBATU)</p></div>
            <div className="card"><h3>Diploma</h3><p>Vidyavardhini Institute of Technology, Gargoti (MSBTE)</p></div>
          </div>
        </Section>
        {certificates.length > 0 && (
          <Section id="certificates" title="Certificates">
            <ul>{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
          </Section>
        )}
        <Section id="contact" title="Contact">
          <div className="card cta">
            <h3>Hiring a frontend developer?</h3>
            <p>Email is the quickest way to reach me: {profile.email}</p>
            <a className="btn" href={mail}>Email me</a>
            {profile.resume && <a className="btn line" href={profile.resume} download>Resume</a>}
            {profile.github && <a className="btn line" href={profile.github}>GitHub</a>}
            {profile.linkedin && <a className="btn line" href={profile.linkedin}>LinkedIn</a>}
          </div>
        </Section>
      </main>
    </>
  );
}
