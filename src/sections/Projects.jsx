const Projects = () => {
  const projects = [
    {
      title: "Event Management System",
      type: "Full-Stack Web",
      date: "Sept 2023",
      tech: ["React", "Node.js", "SQL"],
      description:
        "A full-stack platform for creating and managing events with user-friendly scheduling and secure data storage.",
      role: "Designed the React UI and implemented the Node.js backend with SQL to manage events and user accounts.",
      link: "",
    },
    {
      title: "Weather Dashboard",
      type: "API-Driven UI",
      date: "2023",
      tech: ["React", "Node.js", "Weather API"],
      description:
        "A dashboard that shows real-time weather information using live API data and a responsive layout.",
      role: "Built API integration, search features, and interactive UI for exploring forecasts by city.",
      link: "",
    },
    {
      title: "Smart Irrigation System",
      type: "IoT / Embedded",
      date: "2025",
      tech: ["Python", "Raspberry Pi", "WeatherAPI", "MQTT"],
      description:
        "IoT system that uses real-time and historical rainfall data to control a relay and automate irrigation.",
      role: "Wrote Python code to fetch weather data, apply thresholds, and control hardware through the Raspberry Pi.",
      link: "",
    },
    {
      title: "SDES Encryption Tool",
      type: "Security / Algorithms",
      date: "2025",
      tech: ["JavaScript", "HTML", "CSS"],
      description:
        "Web-based tool implementing Simplified DES encryption and decryption for educational use.",
      role: "Implemented the SDES algorithm, key generation, and a simple interface for entering plaintext and keys.",
      link: "",
    },
    {
      title: "AthletiTrack (Sports Analytics)",
      type: "In Progress",
      date: "2025–",
      tech: ["React", "Node.js", "MongoDB"],
      description:
        "A sports analytics app to track players, stats, and performance with authentication and data visualization.",
      role: "Designing data models, API routes, and frontend components for managing players and match stats.",
      link: "",
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <p className="eyebrow">Projects</p>
        <h2>Things I’ve built and worked on.</h2>
        <p className="section-intro">
          A mix of class projects, personal work, and systems I’ve explored
          while learning different technologies.
        </p>
      </div>

      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.title} className="card project-card">
            <div className="card-top-row">
              <h3>{project.title}</h3>
              <span className="project-type">{project.type}</span>
            </div>

            <p className="card-meta">
              <span>{project.date}</span>
              <span>{project.tech.join(" · ")}</span>
            </p>

            <p>{project.description}</p>
            <p className="card-role">
              <strong>My contribution:</strong> {project.role}
            </p>

            <div className="chip-row">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="card-link"
              >
                View on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
