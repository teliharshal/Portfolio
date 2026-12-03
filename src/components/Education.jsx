const EDU = [
  {
    ic: "cap",
    t: "Bachelor of Engineering",
    s: "Computer Engineering",
    i: "Matoshri College Of Engineering and Research Center",
    u: "Savitribai Phule Pune University",
    l: "Nashik, Maharashtra",
    y: "2021 – 2025",
    v: "7.9",
    vl: "CGPA",
    subs: [
      "Data Structures & Algorithms",
      "Database Management",
      "Web Technologies",
      "Software Engineering",
    ],
  },
  {
    ic: "award",
    t: "Higher Secondary Certificate",
    s: "Science — PCMB",
    i: "Sane Guruji Secondary & Higher Secondary School",
    u: "State Board",
    l: "Yawal, Maharashtra",
    y: "2019 – 2021",
    v: "81.17%",
    vl: "Percentage",
    subs: ["Physics", "Chemistry", "Mathematics", "Biology"],
  },
  {
    ic: "award",
    t: "Secondary School Certificate",
    s: "General Studies",
    i: "Bal Sanskar Secondary School",
    u: "State Board",
    l: "Yawal, Maharashtra",
    y: "2018 – 2019",
    v: "81%",
    vl: "Percentage",
    subs: ["Mathematics", "Science", "English", "Social Studies"],
  },
];

function EduIcon({ type }) {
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
      {type === "cap" ? (
        <>
          <path d="M22 9l-10-5L2 9l10 5 10-5z" />
          <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
        </>
      ) : (
        <>
          <circle cx="12" cy="9" r="6" />
          <path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5" />
        </>
      )}
    </svg>
  );
}

function Education() {
  return (
    <section className="sec" id="education">
      <div className="sk-head">
        <h2>Education</h2>
        <p>The academic foundation that shaped my technical thinking.</p>
      </div>

      <div className="rail" id="edu-list">
        {EDU.map((e) => (
          <div
            key={e.t}
            className="item open"
            style={{ "--c": "#e0a63a", "--on": "#1b1304" }}
          >
            <span className="dot" />
            <div className="tcard">
              <div className="thead">
                <span className="ticon">
                  <EduIcon type={e.ic} />
                </span>
                <span className="tmain">
                  <div className="tmeta" style={{ margin: "0 0 8px" }}>
                    <span className="tag">Completed</span>
                    <span>{e.y}</span>
                  </div>
                  <h3>{e.t}</h3>
                  <div className="co">{e.s}</div>
                  <div className="edu-line">
                    <b>{e.i}</b>
                    <br />
                    {e.u}, {e.l}
                  </div>
                </span>
                <span className="score">
                  <b>{e.v}</b>
                  <small>{e.vl}</small>
                </span>
              </div>

              {e.subs && (
                <div className="subj">
                  <small>Key subjects</small>
                  <div className="techs" style={{ margin: 0 }}>
                    {e.subs.map((sub) => (
                      <span key={sub}>{sub}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
