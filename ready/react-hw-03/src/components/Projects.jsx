import "./ProjectCard.jsx";
import "../data/ProjectsData.js";

import ProjectCard from "./ProjectCard.jsx";
import projects from "../data/ProjectsData.js";  // данные подтягиваю из отдельного js файла 

function Projects()  // Секция минимум с тремя ProjectCard. 
{
    return (
        <section id="projects" className="projects">
            <h2>Мои проекты:</h2>
            <div className="projects-list">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                    />
                ))}
            </div>
        </section>
    );
}

export default Projects;