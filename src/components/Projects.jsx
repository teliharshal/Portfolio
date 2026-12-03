import { useState } from "react";
import project1 from "../assets/Projects/project_1.png";
import growImg from "../assets/Projects/grow.jpg";

const PROJECTS = [
  {
    k: "Automated Business Lead Generation Platform",
    t: "Grow",
    y: "Nov 2026",
    description:
      "Full-stack business lead generation platform to discover and collect business information by city, location, and category, focusing on businesses without websites.",
    highlights: [
      "Built RESTful APIs using Java and Spring Boot with PostgreSQL to manage business discovery, lead data, search jobs, and CSV/Excel exports.",
      "Implemented role-based access control for SuperAdmin, Admin, and User with dedicated dashboards.",
      "Deployed on AWS EC2 using Nginx with automated CI/CD through GitHub Actions.",
    ],
    tags: ["React.js", "Spring Boot", "PostgreSQL", "AWS EC2"],
    live: "https://grow.rimacle.com/login",
    github: "",
    img: growImg,
    alt: "Screenshot of the Grow Automated Business Lead Generation Platform",
  },
  {
    k: "Full stack web application",
    t: "Stack Trace - Employee Skill Management",
    y: "2026",
    description:
      "Scalable workforce training platform that simplifies employee skill development, assessment, and progress analytics.",
    highlights: [
      "Enables admins to assign skills, set completion timelines, and onboard employees through secure invitation links.",
      "Built interactive dashboards with JWT authentication, RBAC, skill assessments, certification validation, and automated reporting.",
    ],
    tags: ["React", "Spring Boot", "MySQL"],
    live: "https://github.com/teliharshal/Stack_Trace",
    github: "https://github.com/teliharshal/Stack_Trace",
    img: project1,
    alt: "Screenshot of the Stack Trace skill management platform",
  },
  {
    k: "Personal portfolio",
    t: "Personal Portfolio Website",
    y: "2026",
    description:
      "Modern responsive portfolio showcasing projects, technical skills, experience, and dark/light theme support.",
    highlights: [
      "Interactive 3D hero workspace built with Three.js, filterable skill stack, and expandable experience/education timelines.",
      "Supports persistent light and dark themes with responsive glassmorphic project cards.",
    ],
    tags: ["React", "Tailwind CSS", "Three.js"],
    live: "https://harshateli.netlify.app/",
    github: "https://github.com/teliharshal/Portfolio",
    mock: true,
  },
];

function Projects() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="sec" id="projects">
      <div className="sk-head">
        <h2>Projects</h2>
        <p>
          A selection of product and engineering work that reflects my approach
          to quality, reliability, and professional execution.
        </p>
      </div>

      <div className="pgrid" id="pgrid">
        {PROJECTS.map((p, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article key={p.t} className={`pcard${isOpen ? " open" : ""}`}>
              <div className="pshot">
                {p.mock ? (
                  <div className="mock" aria-hidden="true">
                    <div className="mk-top">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="mk-body">
                      <div className="mk-l">
                        <b />
                        <b className="w2" />
                        <b className="w3" />
                        <span>
                          <em />
                          <em />
                        </span>
                      </div>
                      <div className="mk-r">
                        <u />
                        <u />
                        <u />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img src={p.img} alt={p.alt} loading="lazy" />
                )}
              </div>

              <div className="pinfo">
                <div>
                  <small>
                    {p.k}, {p.y}
                  </small>
                  <h3>{p.t}</h3>
                </div>
                {p.live && (
                  <a
                    className="pgo"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live{" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </a>
                )}
              </div>

              <p className="pdesc">{p.description}</p>

              <div className="pfoot">
                <div className="techs">
                  {p.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="pactions">
                  {p.github && (
                    <a
                      className="pbtn"
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    className="pbtn"
                    aria-expanded={isOpen ? "true" : "false"}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    {isOpen ? "Less" : "Details"}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.25s",
                      }}
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="tbody">
                <div className="tin">
                  <div className="tpad">
                    <ul>
                      {p.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
