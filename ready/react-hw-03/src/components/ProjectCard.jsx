function ProjectCard(props)  // Карточка учебного проекта с названием и описанием. 
{
    return (
        <article className="project-card">
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </article>
    );
}

export default ProjectCard;