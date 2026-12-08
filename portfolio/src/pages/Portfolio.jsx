/* Portfolio page */
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import Popup from "../components/Popup";
import typingGameImg from "../assets/typing-game.png";
import bookTrackerImg from "../assets/book-tracker.png";
import atmImg from "../assets/atm.png";

/* Project data: an array of objects */
const projects = [
    {
        name: "Typing Game",
        screenshot: typingGameImg,
        github: "https://github.com/sabbycorrie-cyber/Js7",
        tech: "JavaScript, HTML, CSS, DOM",
        what: "A typing game where you type the word on screen before the timer runs out. Each correct word gives a point and 5 extra seconds.",
        learned: "Working with the DOM: event listeners, updating the page with JavaScript, and timers with setInterval.",
        role: "Solo project",
        challenges: "Keeping variables in the right scope and stopping the timer at zero to show the end screen.",
    },
    {
        name: "Book Tracker",
        screenshot: bookTrackerImg,
        github: "https://github.com/sabbycorrie-cyber/Js6",
        tech: "JavaScript, arrays, objects",
        what: "A book tracker where you add books with a title, author and genre, list them all, and mark a book as read.",
        learned: "Storing objects in an array, looping through them with forEach and searching with find.",
        role: "Solo project",
        challenges: "Finding a book by title no matter how it was typed, and stopping empty books from being saved.",
    },
    {
        name: "ATM",
        screenshot: atmImg,
        github: "https://github.com/sabbycorrie-cyber/Js5",
        tech: "JavaScript, objects, methods",
        what: "An ATM where you can check your balance, deposit and withdraw money from a menu.",
        learned: "Building an object with its own methods and using this to update its values, plus a switch for the menu.",
        role: "Solo project",
        challenges: "Stopping withdrawals larger than the balance and handling input that isn't a number.",
    },
];

function Portfolio() {

    /* Show or hide projects */
    const [showProjects, setShowProjects] = useState(false);

    /* The project that was clicked (null = no popup) */
    const [selectedProject, setSelectedProject] = useState(null);

    /* What the user types in the search bar */
    const [searchTerm, setSearchTerm] = useState("");

    /* Search: keep projects whose name OR one of their techs matches */
    const search = searchTerm.toLowerCase().trim();

    const filteredProjects = projects.filter((project) => {
        const nameMatch = project.name.toLowerCase().includes(search);

        // split turns "JavaScript, HTML, CSS" into ["JavaScript", "HTML", "CSS"]
        const techMatch = project.tech
            .split(", ")
            .some((tech) => tech.toLowerCase().includes(search));

        return nameMatch || techMatch;
    });

    /* Render portfolio page */
    return (
        <main className="projects-page">
            <h1>My Projects</h1>

            {/* Preview button */}
            <button className="preview-btn" onClick={() => setShowProjects(!showProjects)}>
                {showProjects ? "Hide projects" : "Preview projects"}
            </button>

            {showProjects && (
                <>
                    {/* Search bar */}
                    <input
                        className="search-bar"
                        type="text"
                        placeholder="Search by name or tech, e.g. ATM or CSS"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    {/* One card per project that matches the search */}
                    <div className="project-grid">
                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.name}
                                name={project.name}
                                screenshot={project.screenshot}
                                tech={project.tech}
                                onClick={() => setSelectedProject(project)}
                            />
                        ))}
                    </div>

                    {/* Message when nothing matches */}
                    {filteredProjects.length === 0 && (
                        <p className="no-results">No projects match "{searchTerm}".</p>
                    )}
                </>
            )}

            {/* Popup for the clicked project */}
            {selectedProject && (
                <Popup
                    name={selectedProject.name}
                    screenshot={selectedProject.screenshot}
                    github={selectedProject.github}
                    tech={selectedProject.tech}
                    what={selectedProject.what}
                    learned={selectedProject.learned}
                    role={selectedProject.role}
                    challenges={selectedProject.challenges}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </main>
    );
}

export default Portfolio;