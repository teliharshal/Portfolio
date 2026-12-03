const FOOTER_SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/teliharshal",
    path: "M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/harshal-teli",
    path: "M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4V9.75z",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/Teli_Harshal_",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <div className="fbrand">Harshal Teli</div>
            <p>
              Full stack developer building refined digital experiences with a
              focus on clean code, usability, and dependable execution.
            </p>
            <ul className="flist fcontact">
              <li>India</li>
              <li>
                <a href="mailto:teliharshal40@gmail.com">
                  teliharshal40@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="flist">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Availability</h4>
            <div className="avail">
              <b>
                <i />
                Open to opportunities
              </b>
              <p>
                Available for internships, freelance projects, and full-time
                roles.
              </p>
            </div>
          </div>

          <div>
            <h4>Connect</h4>
            <div className="soc" id="fsoc">
              {FOOTER_SOCIALS.map((s) => (
                <a
                  key={s.name}
                  className="circle"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                >
                  <svg
                    className="s"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="fbar">
          <span>© 2026 Harshal Teli. All rights reserved.</span>
          <a className="to-top" href="#top">
            Back to top{" "}
            <span className="circle" id="up" aria-hidden="true">
              <svg
                className="s"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5m0 0l-6 6m6-6l6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
