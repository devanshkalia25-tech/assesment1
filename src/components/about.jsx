import "../style/about.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <p className="section-sub">My background and academic journey</p>

        <div className="about-grid">
          {/* Left Column: Education / Timeline card */}
          <div className="about-card fade-up">
            <h3 className="about-card-title">Education</h3>
            
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-header">
                  <span className="timeline-duration">2023 - Present</span>
                  <span className="timeline-tag">Undergrad</span>
                </div>
                <h4 className="timeline-title">B.Tech in Information Technology</h4>
                <p className="timeline-institution">Uka Tarsadia University</p>
                <p className="timeline-details">
                  Currently in <strong>3rd Year (5th Semester)</strong>. Gaining strong theoretical and practical knowledge in software engineering, database management systems, web technologies, and data structures.
                </p>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-header">
                  <span className="timeline-duration">Prior</span>
                  <span className="timeline-tag">Schooling</span>
                </div>
                <h4 className="timeline-title">Higher Secondary Education</h4>
                <p className="timeline-institution">Science &amp; Information Technology Stream</p>
                <p className="timeline-details">
                  Built a solid foundation in computer applications, programming concepts, and mathematics.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio and quick facts */}
          <div className="about-info fade-up delay-1">
            <h3 className="about-info-title">Who I Am</h3>
            <p className="about-bio">
              I am a passionate software student based in India, eager to build high-performance web experiences. Currently pursuing my B.Tech degree, I bridge the gap between classroom theory and practical software development by engineering real-world projects.
            </p>
            <p className="about-bio">
              My core interests lie in modern frontend development, UI/UX accessibility, and building fully responsive layouts. Having worked on both standard web technologies (HTML, CSS, JS) and advanced libraries (React), I strive to write clean, semantic code that delivers premium user experiences.
            </p>

            <div className="info-stats-grid">
              <div className="stat-card">
                <span className="stat-num">3rd</span>
                <span className="stat-label">Year BTech Student</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">5th</span>
                <span className="stat-label">Semester (IT)</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">2+</span>
                <span className="stat-label">Main Web Projects</span>
              </div>
            </div>

            <div className="quick-details">
              <div className="detail-item">
                <strong>University:</strong> Uka Tarsadia University
              </div>
              <div className="detail-item">
                <strong>Focus Area:</strong> Frontend &amp; Responsive Web Apps
              </div>
              <div className="detail-item">
                <strong>Current Goal:</strong> Mastering React &amp; Modern Styling
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
