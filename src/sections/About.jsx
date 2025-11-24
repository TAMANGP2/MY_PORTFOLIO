const About = () => {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <p className="eyebrow">About</p>
        <h2>Who I am.</h2>
        <p className="section-intro">
          I like understanding how systems work—from hardware racks and
          networks to the software that runs on them—and then improving them
          through code, testing, and good collaboration.
        </p>
      </div>

      <div className="two-column about-layout">
        <div className="about-text">
          <p>
            I’m a Computer Science major at Northern Kentucky University with
            minors in Mathematics and Information Technology, graduating in May
            2026 with a 3.7 GPA. I’m interested in software engineering, system
            testing, and full-stack development.
          </p>
          <p>
            At <strong>Jabil</strong>, I work as a Rack Tester Intern, where I
            perform hardware debugging, automate rack tests with Linux-based
            tools, and collaborate with engineers to improve reliability and
            efficiency across multiple systems.
          </p>
          <p>
            I’ve also worked as a{" "}
            <strong>Teaching Assistant for Python and Computer Networks</strong>
            , leading review sessions, supporting labs, and helping students
            build confidence with programming and networking concepts.
          </p>
          <p>
            My projects range from event management and weather dashboards in
            React and Node.js to optimization research and IoT systems on
            Raspberry Pi. I enjoy learning new tools, breaking down complex
            problems, and shipping things that actually work.
          </p>
        </div>

        <aside className="about-aside">
          <div className="info-card">
            <h3>Quick snapshot</h3>
            <ul>
              <li>
                <span>Degree</span>
                <strong>B.S. Computer Science</strong>
              </li>
              <li>
                <span>Minors</span>
                <strong>Math &amp; IT</strong>
              </li>
              <li>
                <span>GPA</span>
                <strong>3.7</strong>
              </li>
              <li>
                <span>Graduation</span>
                <strong>May 2026</strong>
              </li>
            </ul>
          </div>

          <div className="info-card">
            <h3>Highlights</h3>
            <ul>
              <li>Dean’s List; International Merit &amp; EDGE Plus scholarships</li>
              <li>Rotary International leadership award</li>
              <li>Nepal Scouts, Red Cross, Interact Club volunteer work</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default About;
