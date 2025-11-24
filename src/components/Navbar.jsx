const Navbar = () => {
  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="logo">Palden Tamang</span>
      </div>
      <nav className="nav-right">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#resume">Resume</a>
        <a href="#internship">Internship</a>
      </nav>
    </header>
  );
};

export default Navbar;
