import ProjectCard from "./projectcard";
import "../style/projects.css";

const PROJECTS_DATA = [
  {
    title: "Online Movie Ticket Booking Website",
    description: "A highly interactive web application simulating a complete cinema ticket reservation workflow. Built to provide a seamless user journey from selecting movies to picking seats in real-time.",
    tags: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation"],
    features: [
      "Interactive seat selection layout with occupied/selected/available states",
      "Real-time ticket counting and price summation as seats are clicked",
      "Movie filtering and showtime selectors that update seating layouts dynamically",
      "Embedded trailer popup players and clean media layouts"
    ],
    demoUrl: "#",
    codeUrl: "#",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <line x1="7" y1="2" x2="7" y2="22" />
        <line x1="17" y1="2" x2="17" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="2" y1="7" x2="7" y2="7" />
        <line x1="2" y1="17" x2="7" y2="17" />
        <line x1="17" y1="17" x2="22" y2="17" />
        <line x1="17" y1="7" x2="22" y2="7" />
      </svg>
    )
  },
  {
    title: "E-Commerce Shopping Platform",
    description: "A stateful shopping application showcasing modern components, filtering tools, and standard responsive interfaces. Simulates real-time cart interactions and checkout paths.",
    tags: ["React.js", "State Hooks", "Vite", "Responsive Design"],
    features: [
      "Dynamic shopping cart with live addition, deletion, and quantity modifications",
      "Robust product search and category filtering with instant updates",
      "Mock checkout form with field validation and order summary calculations",
      "Product details modal displaying specs, sizes, and mock ratings"
    ],
    demoUrl: "#",
    codeUrl: "#",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    )
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Selected <span>Projects</span></h2>
        <p className="section-sub">A showcase of recent web applications built from scratch</p>

        <div className="projects-grid-v2">
          {PROJECTS_DATA.map((proj, idx) => (
            <ProjectCard
              key={proj.title}
              title={proj.title}
              description={proj.description}
              tags={proj.tags}
              features={proj.features}
              demoUrl={proj.demoUrl}
              codeUrl={proj.codeUrl}
              icon={proj.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
