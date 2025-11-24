const Internship = () => {
  return (
    <section id="internship" className="section">
      <div className="section-header">
        <p className="eyebrow">Internship</p>
        <h2>Rack testing at Jabil.</h2>
        <p className="section-intro">
          I’m currently working as a Rack Tester Intern. Some details are
          confidential, but this is the general type of work I do and what I’m
          learning.
        </p>
      </div>

      <div className="two-column">
        <div>
          <ul className="bullet-list">
            <li>
              Performing hardware debugging and running automated tests on rack
              systems.
            </li>
            <li>
              Using Linux-based tools and scripts to monitor system performance
              and connectivity.
            </li>
            <li>
              Collaborating with engineers to troubleshoot issues and improve
              testing workflows.
            </li>
            <li>
              Documenting test results and learning best practices for reliable
              system deployment.
            </li>
          </ul>
        </div>

        <aside className="info-card">
          <h3>What I’m building here</h3>
          <ul>
            <li>Deeper understanding of hardware + software interaction</li>
            <li>Comfort with Linux, scripting, and automation</li>
            <li>Experience working with engineers on real systems</li>
          </ul>
          <p className="muted">
            Note: I’ll add more detailed artifacts when they can be shared
            without violating confidentiality.
          </p>
        </aside>
      </div>
    </section>
  );
};

export default Internship;
