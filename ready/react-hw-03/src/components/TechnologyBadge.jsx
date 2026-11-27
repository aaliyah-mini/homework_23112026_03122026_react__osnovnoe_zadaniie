// отображает название и короткое описание технологии 
function TechnologyBadge(props)  // название и короткое описание приходит через props 
{
    return (
        <span className="tech-badge">
            <strong>{props.title}</strong>
            {props.description && (
                <span className="tech-badge__desc">{props.description}</span>
            )}
        </span>
    );
}

export default TechnologyBadge; 