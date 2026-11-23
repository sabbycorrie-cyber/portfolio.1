import ProjectCard from "./components/";
import guessgeoImg from "./assets/";
import typingGameImg from "./assets/";
import portfolioImg from "./assets/";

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
                    what="A geography game where players identify locations from Street View clues and earn points for correct guesses."
                    learned=""
                    role=""
                    challenges=""
                />

                {/* Project 2: Typing Game */}
                <ProjectCard
                    name="Typing Game"
                    screenshot={typingGameImg}
                    github="https://github.com/sabbycorrie-cyber/Js7"
                    tech="JavaScript, HTML, CSS, DOM"
                    what=""
                    learned=""
                    role="Solo project"
                    challenges=""
                />

                {/* Project 3: Portfolio */}
                <ProjectCard
                    name="Portfolio"
                    screenshot={portfolioImg}
                    github=""
                    tech="React, Vite, React Router, CSS"
                    what=""
                    learned=""
                    role="Solo project"
                    challenges=""
                />
            </div>
        </main>
    );
}

export default App;