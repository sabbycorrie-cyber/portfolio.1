import ProjectCard from "./components/ProjectCard";
import guessgeoImg from "./assets/guessgeo.jpg";
import typingGameImg from "./assets/typing-game.png";
import portfolioImg from "./assets/portfolio.jpg";

function App() {
  /* Render projects */
    return (
        <main className="projects-page">
            <h1>My Projects</h1>

            <div className="project-grid">

                {/* Project 1: GuessGeo */}
                <ProjectCard
                    name="GuessGeo"
                    screenshot={guessgeoImg}
                    github="https://github.com/sabbycorrie-cyber/guessgeo"
                    tech="React, JavaScript, Google Street View API, HTML, CSS"
                    what="A geography game where players guess locations from Street View images and earn points for correct answers."
                    learned="Managing state, handling user input, working with a third-party API and structuring a larger React app."
                    role="Gameplay developer and repository lead in a team of three."
                    challenges="Getting the game logic and score updates right, and keeping the game smooth on different screen sizes."
                />

                {/* Project 2: Typing Game */}
                <ProjectCard
                    name="Typing Game"
                    screenshot={typingGameImg}
                    github="https://github.com/sabbycorrie-cyber/Js7"
                    tech="JavaScript, HTML, CSS, DOM"
                    what="A typing game where you type the word on screen before the timer runs out. Each correct word gives a point and 5 extra seconds."
                    learned="Working with the DOM: event listeners, updating the page with JavaScript, and timers with setInterval."
                    role="Solo project"
                    challenges="Keeping variables in the right scope and stopping the timer at zero to show the end screen."
                />

                {/* Project 3: Portfolio */}
                <ProjectCard
                    name="Portfolio"
                    screenshot={portfolioImg}
                    github="https://github.com/sabbycorrie-cyber/portfolio"
                    tech="React, Vite, React Router, CSS"
                    what="A multi-page portfolio that shows my projects, skills and how I work."
                    learned="Building reusable components, using React hooks and setting up page navigation with React Router."
                    role="Solo project"
                    challenges="Keeping the design consistent across pages and the components easy to grow as I add more projects."
                />
            </div>
        </main>
    );
}

export default App;
