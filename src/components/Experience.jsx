import { useRef, useState } from "react";

const EXP = [
  {
    r: "Full Stack Developer Intern",
    c: "Codeverge IT Solutions",
    d: "Feb 2026 – May 2026",
    l: "Pune, Maharashtra",
    col: "#3a6ed8",
    pts: [
      "Built scalable web applications using React.js, Spring Boot, and MySQL with a focus on performance and maintainability.",
      "Developed REST APIs and backend services using Java and Spring Boot for secure and efficient data processing.",
      "Created responsive and user-friendly interfaces using React.js, JavaScript, HTML, and CSS following modern UI/UX principles.",
      "Enhanced accessibility, responsiveness, and user experience for community-focused platforms including Yuva-Mitra and Anand Sadhana Mission.",
    ],
    t: ["React", "Spring Boot", "MySQL", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    r: "Software Developer Intern",
    c: "Numetry Technologies",
    d: "Jan 2025 – Jun 2025",
    l: "Remote",
    col: "#2fb4ad",
    pts: [
      "Built reusable React.js components to create scalable and maintainable web applications.",
      "Integrated frontend applications with Spring Boot REST APIs, ensuring seamless data flow, efficient communication, and reliable user experiences across web platforms.",
      "Followed TDD practices to enhance software quality, reliability, and overall application performance.",
    ],
    t: ["React", "Spring Boot", "MySQL"],
  },
  {
    r: "Full-Stack Developer Intern",
    c: "Netleap IT Training and Solutions",
    d: "Dec 2023 – Jan 2024",
    l: "Nashik, Maharashtra",
    col: "#f07a4d",
    pts: [
      "Built modular and reusable UI components using HTML, CSS, and JavaScript for scalable web applications.",
      "Managed code repositories and version control workflows using Git and collaborative development practices.",
      "Worked effectively in a cross-functional team environment to deliver projects through structured planning and coordination.",
    ],
    t: ["React", "JavaScript", "HTML", "CSS"],
  },
];

function BriefIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />
    </svg>
  );
}

function ChevIcon() {
  return (
    <svg
      className="chev"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Experience() {
  const [openIdx, setOpenIdx] = useState(0);
  const [selectedSide, setSelectedSide] = useState(0);
  const itemRefs = useRef([]);

  const handleOpen = (idx, shouldScroll) => {
    const hasPoints = EXP[idx]?.pts.length > 0;
    setSelectedSide(idx);
    if (shouldScroll) {
      setOpenIdx(hasPoints ? idx : -1);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      itemRefs.current[idx]?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    } else {
      setOpenIdx((prev) => (prev === idx ? -1 : hasPoints ? idx : -1));
    }
  };

  return (
    <section className="sec" id="experience">
      <div className="sk-head">
        <h2>Work experience</h2>
        <p>Hands-on experience building real-world products across the stack.</p>
      </div>

      <div className="exp">
        <div className="rail" id="exp-list">
          {EXP.map((e, i) => {
            const has = e.pts.length > 0;
            const isOpen = openIdx === i && has;
            const HeaderTag = has ? "button" : "div";

            return (
              <div
                key={e.c}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={`item${isOpen ? " open" : ""}`}
                style={{ "--c": e.col }}
              >
                <span className="dot" />
                <div className="tcard">
                  <HeaderTag
                    {...(has
                      ? {
                          type: "button",
                          "aria-expanded": isOpen ? "true" : "false",
                          onClick: () => handleOpen(i, false),
                        }
                      : {})}
                    className="thead"
                  >
                    <span className="ticon">
                      <BriefIcon />
                    </span>
                    <span className="tmain">
                      <h3>{e.r}</h3>
                      <div className="co">{e.c}</div>
                      <div className="tmeta">
                        <span>{e.d}</span>
                        <span>{e.l}</span>
                        <span className="tag">Internship</span>
                      </div>
                    </span>
                    {has && <ChevIcon />}
                  </HeaderTag>

                  {has && (
                    <div className="tbody">
                      <div className="tin">
                        <div className="tpad">
                          <ul>
                            {e.pts.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                          <div className="techs">
                            {e.t.map((tech) => (
                              <span key={tech}>{tech}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="side" id="exp-side" aria-label="Experience timeline">
          <div className="panel">
            <h4>Timeline</h4>
            {EXP.map((e, i) => (
              <button
                key={e.c}
                type="button"
                className={`tl-btn${selectedSide === i ? " on" : ""}`}
                style={{ "--c": e.col }}
                onClick={() => handleOpen(i, true)}
              >
                <i />
                <span>
                  <b>{e.c}</b>
                  <small>{e.d}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="panel open-work">
            <i />
            <div>
              <b>Open to work</b>
              <small>Available for full-time roles and internships</small>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Experience;
