const Resume = () => {
  const skillsPrimary = [
    "Python",
    "Java",
    "JavaScript",
    "C++",
    "SQL",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "HTML/CSS",
    "Git",
    "Linux",
    "AWS",
  ];

  const skillsSoft = [
    "Analytical Thinking",
    "Problem Solving",
    "Team Collaboration",
    "Adaptability",
    "Empathy",
    "Active Listening",
    "Clear Communication",
    "Time Management",
    "Attention to Detail",
  ];

  return (
    <section id="resume" className="section">
      <div className="section-header">
        <p className="eyebrow">Resume</p>
        <h2>Experience &amp; skills.</h2>
        <p className="section-intro">
          A quick overview of what I’ve done so far. For full details, you can
          open the PDF version of my resume.
        </p>
      </div>

      <div className="two-column resume-layout">
        <div>
          <h3 className="subheading">Experience timeline</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <h4>Rack Tester Intern · Jabil Inc.</h4>
                <p className="timeline-meta">May 2025 – Present · Florence, KY</p>
                <ul>
                  <li>
                    Performed hardware debugging and automated rack testing
                    using Linux-based tools and scripts.
                  </li>
                  <li>
                    Collaborated with engineers to identify connectivity issues
                    and improve system efficiency.
                  </li>
                  <li>
                    Helped refine testing workflows and improve reliability
                    across multiple systems.
                  </li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <h4>Teaching Assistant · Python &amp; Computer Networks</h4>
                <p className="timeline-meta">
                  Fall 2023 &amp; Fall 2024 · Northern Kentucky University
                </p>
                <ul>
                  <li>
                    Led review sessions and helped students strengthen their
                    understanding of programming and networking concepts.
                  </li>
                  <li>
                    Assisted with hands-on labs, debugging, troubleshooting, and
                    explaining key topics.
                  </li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <h4>Research Assistant · Software Optimization</h4>
                <p className="timeline-meta">
                  May 2023 – Aug 2023 · Northern Kentucky University
                </p>
                <ul>
                  <li>
                    Assisted in research focused on improving software
                    development practices and performance efficiency.
                  </li>
                  <li>
                    Helped design and evaluate prototype systems for code
                    optimization and testing.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="education-block">
            <h3 className="subheading">Education</h3>
            <p className="edu-title">
              Northern Kentucky University · B.S. Computer Science
            </p>
            <p className="edu-meta">
              Minors in Mathematics &amp; Information Technology · GPA 3.7 ·
              Expected Graduation May 2026
            </p>
          </div>
        </div>

        <aside>
          <h3 className="subheading">Technical skills</h3>
          <div className="chip-row">
            {skillsPrimary.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>

          <h3 className="subheading" style={{ marginTop: "1.8rem" }}>
            Interpersonal
          </h3>
          <div className="chip-row">
            {skillsSoft.map((skill) => (
              <span key={skill} className="chip chip-soft">
                {skill}
              </span>
            ))}
          </div>

          <h3 className="subheading" style={{ marginTop: "1.8rem" }}>
            Awards &amp; leadership
          </h3>
          <ul className="bullet-list">
            <li>Dean’s List; International Merit &amp; EDGE Plus scholarships</li>
            <li>Rotary International Award (2019)</li>
            <li>
              Active in Nepal Scouts, Red Cross, and Interact Club, leading
              community and environmental initiatives.
            </li>
          </ul>

          <a
            href="/palden_new_resume.pdf"
            className="btn primary"
            target="_blank"
            rel="noreferrer"
            style={{ marginTop: "1.5rem" }}
          >
            View Full Resume (PDF)
          </a>
        </aside>
      </div>
    </section>
  );
};

export default Resume;
