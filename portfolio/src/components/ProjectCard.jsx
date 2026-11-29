/* Project card component */
import "./ProjectCard.css";

function ProjectCard({ name, screenshot, github, tech, what, learned, role, challenges }) {

    /* Render project card */
    return (
        <article className="project-card">

            {/* Project screenshot */}
            <img className="project-image" src={screenshot} alt={`Screenshot of ${name}`} />

            <div className="project-body">
                <h2 className="project-name">{name}</h2>

                {/* Tech used */}
                <p className="project-tech">{tech}</p>

                {/* Short write-up */}
                <div className="project-writeup">
                    <h3>What it does</h3>
                    <p>{what}</p>

                    <h3>What I learned</h3>
                    <p>{learned}</p>

                    <h3>My role</h3>
                    <p>{role}</p>

                    <h3>Challenges I solved</h3>
                    <p>{challenges}</p>
                </div>

                {/* GitHub repo */}
                <a className="project-link" href={github} target="_blank" rel="noreferrer">
                    View on GitHub
                </a>
            </div>
        </article>
    );
}

export default ProjectCard;
