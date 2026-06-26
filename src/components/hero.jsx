import "../style/hero.css";

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Visual elements */}
        <div className="hero-badge fade-up">
          <span className="badge-dot"></span>
          Available for Opportunities
        </div>

        <h1 className="hero-title fade-up delay-1">
          Building Digital <span className="highlight">Experiences</span> That Matter.
        </h1>
        
        <p className="hero-subtitle fade-up delay-2">
          Hi, I am <span className="name-bold">Devansh Kalia</span>. I'm currently a 3rd-year student (5th Semester) pursuing <strong>B.Tech in Information Technology</strong> at <strong>Uka Tarsadia University</strong>. I specialize in building responsive, lightweight, and modern web applications.
        </p>

        <div className="hero-ctas fade-up delay-3">
          <button onClick={() => scrollTo("projects")} className="btn btn-primary">
            View My Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
          <button onClick={() => scrollTo("contact")} className="btn btn-outline">
            Let's Talk
          </button>
        </div>

        <div className="hero-scroll-indicator fade-up delay-4" onClick={() => scrollTo("about")}>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll Down</span>
        </div>
      </div>
      
      {/* Decorative ambient background blur vectors */}
      <div className="ambient-glow bg-glow-1"></div>
      <div className="ambient-glow bg-glow-2"></div>
    </section>
  );
};

export default Hero;
