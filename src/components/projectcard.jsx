const ProjectCard = ({ title, description, tags, features, demoUrl, codeUrl, icon }) => {
  return (
    <article className="project-card">
      <div className="project-icon">{icon}</div>
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tags">
          {tags?.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        {features?.length > 0 && (
          <ul className="project-features">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
        <div className="project-links">
          <a href={demoUrl} className="project-link" target="_blank" rel="noreferrer">
            Live Demo
          </a>
          <a href={codeUrl} className="project-link" target="_blank" rel="noreferrer">
            View Code
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
