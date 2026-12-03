const CHANNELS = [
  {
    n: "LinkedIn",
    v: "linkedin.com/in/harshal-teli",
    d: "Connect with me professionally",
    h: "https://linkedin.com/in/harshal-teli",
    ic: "li",
    fill: true,
    c: "#0a66c2",
    on: "#fff",
  },
  {
    n: "X (Twitter)",
    v: "@Teli_Harshal_",
    d: "Follow me for tech thoughts and updates",
    h: "https://x.com/Teli_Harshal_",
    ic: "x",
    fill: true,
    c: "#1d9bf0",
    on: "#fff",
  },
  {
    n: "Email",
    v: "teliharshal40@gmail.com",
    d: "Best for project discussions and opportunities",
    h: "mailto:teliharshal40@gmail.com",
    ic: "mail",
    fill: false,
    c: "#e0a63a",
    on: "#1b1304",
  },
];

function ChannelIcon({ type, fill }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? undefined : "currentColor"}
      strokeWidth={fill ? undefined : "1.8"}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "li" && (
        <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4V9.75z" />
      )}
      {type === "x" && (
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      )}
      {type === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </>
      )}
    </svg>
  );
}

function Contact() {
  return (
    <section className="sec" id="contact">
      <div className="sk-head">
        <h2>Let’s connect</h2>
        <p>
          I am open to full-time roles, internships, and freelance projects.
          Reach out through any of the channels below.
        </p>
      </div>

      <div className="cgrid" id="cgrid">
        {CHANNELS.map((s) => {
          const isExternal = s.h.startsWith("http");
          return (
            <a
              key={s.n}
              className="ccard"
              href={s.h}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              style={{ "--c": s.c, "--on": s.on }}
            >
              <span className="cico">
                <ChannelIcon type={s.ic} fill={s.fill} />
              </span>
              <small>{s.n}</small>
              <b>{s.v}</b>
              <p>{s.d}</p>
              <svg
                className="go"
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
          );
        })}
      </div>
    </section>
  );
}

export default Contact;
