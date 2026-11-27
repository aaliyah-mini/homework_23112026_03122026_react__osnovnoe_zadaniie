import "./TechnologyBadge.jsx";
import "../data/SkillsData.js";

import TechnologyBadge from "./TechnologyBadge.jsx";
import skills from "../data/SkillsData.js";

function Skills()  // Список изучаемых технологий. 
{
    return (
        <section id="skills" className="skills">
            <h2>Мои навыки:</h2>
            <div className="skills-list">
                {skills.map((skill) => (
                    <TechnologyBadge
                        key={skill.id}
                        title={skill.title}
                        description={skill.description}
                    />
                ))}
            </div>
        </section>
    );
}

export default Skills;