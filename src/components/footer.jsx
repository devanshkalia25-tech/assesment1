import "../style/footer.css";

const Footer = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-brand">
          <button className="logo" onClick={() => scrollTo("home")}>
            <span className="logoAngle">&lt;</span>
            Devansh<span className="logoDot">.</span>dev
            <span className="logoAngle">/&gt;</span>
          </button>
          <p className="footer-tagline">
            B.Tech IT Student at Uka Tarsadia University
          </p>
        </div>

        <div className="footer-links">
          <button onClick={() => scrollTo("home")} className="footer-link">Home</button>
          <button onClick={() => scrollTo("about")} className="footer-link">About</button>
          <button onClick={() => scrollTo("skills")} className="footer-link">Skills</button>
          <button onClick={() => scrollTo("projects")} className="footer-link">Projects</button>
          <button onClick={() => scrollTo("contact")} className="footer-link">Contact</button>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Devansh Kalia. All rights reserved.
          </p>
          <p className="made-with">
            Designed &amp; Developed with React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
