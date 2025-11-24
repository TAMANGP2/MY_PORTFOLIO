import Navbar from "./components/Navbar.jsx";
import Home from "./sections/Home.jsx";
import About from "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
import Resume from "./sections/Resume.jsx";
import Internship from "./sections/Internship.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Resume />
        <Internship />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Palden Tamang · Portfolio</p>
      </footer>
    </>
  );
}

export default App;
