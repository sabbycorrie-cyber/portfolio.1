/* Project card component */
import "./ProjectCard.css";

function ProjectCard({ name, screenshot, tech, onClick }) {

    /* Render project card */
    return (
        <article className="project-card" onClick={onClick}>

            {/* Project screenshot */}
            <img className="project-image" src={screenshot} alt={`Screenshot of ${name}`} />

            <div className="project-body">
                <h2 className="project-name">{name}</h2>
                <p className="project-tech">{tech}</p>
                <p className="project-more">Click to read more</p>
            </div>
        </article>
    );
}

export default ProjectCard;