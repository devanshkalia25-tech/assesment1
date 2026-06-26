import { useState, useEffect } from "react";
import "../style/navbar.css";

const NAV_LINKS = [
  { id: "home",     label: "Home" },
  { id: "about",    label: "About" },
  { id: "skills",   label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact",  label: "Contact" },
];

const Navbar = ({ theme, toggleTheme, activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav container">
        {/* Logo */}
        <button className="logo" onClick={() => scrollTo("home")}>
          <span className="logoAngle">&lt;</span>
          Devansh<span className="logoDot">.</span>dev
          <span className="logoAngle">/&gt;</span>
        </button>

        {/* Desktop Links */}
        <ul className="links">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`link ${activeSection === id ? "active" : ""}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="controls">
          <button className="themeToggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? "☀︎" : "◑"}
          </button>
          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`drawer ${menuOpen ? "drawerOpen" : ""}`}>
        {NAV_LINKS.map(({ id, label }, i) => (
          <button
            key={id}
            className={`drawerLink ${activeSection === id ? "active" : ""}`}
            onClick={() => scrollTo(id)}
            style={{ animationDelay: `${i * .06}s` }}
          >
            <span className="drawerIdx">0{i + 1}</span> {label}
          </button>
        ))}
        <div className="drawerTheme">
          <button className="themeToggle" onClick={toggleTheme}>
            {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;