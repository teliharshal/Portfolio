function About() {
  return (
    <section className="sec" id="about">
      <div className="sk-head">
        <h2>About</h2>
        <p>
          Full stack developer building refined digital experiences with a focus
          on clean code, usability, and dependable execution.
        </p>
      </div>
      <p className="about-lead">
        I’m a full stack developer from India with a B.E. in Computer
        Engineering and internship experience across Java, Spring Boot, React
        and MySQL.{" "}
        <span>
          I care about clean architecture, interfaces that feel professional
          from the first interaction, and software people can rely on.
        </span>
      </p>
      <dl className="facts">
        <div>
          <dt>Focus</dt>
          <dd>Full stack development</dd>
        </div>
        <div>
          <dt>Approach</dt>
          <dd>Clean and scalable</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>India, open to remote</dd>
        </div>
      </dl>
    </section>
  );
}

export default About;
