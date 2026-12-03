import { useEffect, useRef, useState } from "react";

const SKILLS = [
  ["HTML5", "Frontend", 95, "#e44d26", "#fff", "H5"],
  ["CSS3", "Frontend", 90, "#2965f1", "#fff", "CSS"],
  ["JavaScript", "Frontend", 85, "#f7df1e", "#161616", "JS"],
  ["React", "Frontend", 88, "#61dafb", "#0a2a35", "Re"],
  ["Tailwind CSS", "Frontend", 90, "#06b6d4", "#fff", "Tw"],
  ["Java", "Backend", 85, "#f89820", "#fff", "Jv"],
  ["Spring Boot", "Backend", 80, "#6db33f", "#fff", "Sp"],
  ["MySQL", "Database", 82, "#4479a1", "#fff", "My"],
  ["SQL", "Database", 85, "#f29111", "#fff", "SQL"],
  ["PostgreSQL", "Database", 75, "#336791", "#fff", "Pg"],
  ["Git", "Tools", 88, "#f05032", "#fff", "Git"],
  ["GitHub", "Tools", 85, "#7b6fd0", "#fff", "GH"],
  ["Docker", "Tools", 75, "#2496ed", "#fff", "Dk"],
];

const CATEGORIES = ["All", "Frontend", "Backend", "Database", "Tools"];

function Skills() {
  const [active, setActive] = useState("All");
  const [inView, setInView] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const gridRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) {
      setInView(true);
      return;
    }
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSelect = (cat) => {
    setActive(cat);
    setPopKey((k) => k + 1);
  };

  return (
    <section className="skills" id="skills">
      <div className="sk-head">
        <h2>Tech stack</h2>
        <p>
          A practical stack centered on strong engineering fundamentals,
          maintainable delivery, and professional product execution.
        </p>
      </div>

      <div className="chips" role="group" aria-label="Filter skills by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="chip"
            aria-pressed={active === cat ? "true" : "false"}
            onClick={() => handleSelect(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div ref={gridRef} className={`grid${inView ? " in" : ""}`} id="grid">
        {SKILLS.map(([name, cat, pct, color, onColor, abbr], i) => {
          const show = active === "All" || cat === active;
          return (
            <article
              key={`${name}-${show ? popKey : "hidden"}`}
              className={`card${show && popKey > 0 ? " pop" : ""}`}
              data-cat={cat}
              hidden={!show}
              style={{
                "--c": color,
                "--on": onColor,
                "--w": pct / 100,
                "--d": `${i * 45}ms`,
              }}
            >
              <div className="tile" aria-hidden="true">
                {abbr}
              </div>
              <h3>{name}</h3>
              <div className="meta">
                <span>{cat}</span>
                <b>{pct}%</b>
              </div>
              <div className="bar">
                <div className="fill" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
