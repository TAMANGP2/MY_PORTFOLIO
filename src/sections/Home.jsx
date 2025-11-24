const Home = () => {
  return (
    <section id="home" className="section hero">
      <div className="hero-inner two-column">
        <div className="hero-left">
          <p className="hero-tag">Software Engineering · Testing · Full-Stack</p>
          <h1>Hi, I’m Palden Tamang.</h1>
          <p className="hero-subtitle">
            I’m a Computer Science student at Northern Kentucky University and a
            Rack Tester Intern at Jabil. I enjoy building full-stack
            applications, testing systems, and turning ideas into reliable
            software.
          </p>

          <div className="pill-row">
            <span className="pill">React &amp; Node.js</span>
            <span className="pill">Linux &amp; Automation</span>
            <span className="pill">Teaching Assistant</span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a href="#resume" className="btn secondary">
              Resume &amp; Experience
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="highlight-card">
            <p className="highlight-label">Current Focus</p>
            <h3>Building and testing real systems.</h3>
            <ul>
              <li>Rack testing &amp; debugging at Jabil</li>
              <li>Full-stack apps in React / Node.js</li>
              <li>IoT projects with Raspberry Pi</li>
            </ul>
            <div className="highlight-badges">
              <span>CS @ NKU · 3.7 GPA</span>
              <span>Graduating May 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
