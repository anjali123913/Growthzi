import React from "react";
import "./projects.css";
import p1 from "../../assets/images/project1.png"; // Aapki project image

const projectData = [
  { id: 1, title: "Project 1", img: p1 },
  { id: 2, title: "Project 2", img: p1 },
  { id: 3, title: "Project 3", img: p1 },
  { id: 4, title: "Project 4", img: p1 },
  { id: 5, title: "Project 5", img: p1 },
];

const Projects = () => {
  return (
    <section className="growthzi-projects">
      <div className="projects-header">
        <h2 className="projects-title">projects<span>()</span></h2>
      </div>

      <div className="projects-slider-container">
        <div className="projects-wrapper">
          {projectData.map((project, index) => (
            <div key={project.id} className={`growthzi-project-card ${index === 1 ? 'active' : ''}`}>
              <div className="card-image-wrapper">
                <img src={project.img} alt={project.title} loading="lazy" />
                {/* Overlay icon jo screenshot mein hai */}
                <div className="card-icon-overlay">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;