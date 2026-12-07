import "./Popup.css";

function Popup({ name, screenshot, github, tech, what, learned, role, challenges, onClose }) {
  /* Render popup window */
    return (
    <div className="popup-overlay" onClick={onClose}>

        {/* stopPropagation stops a click inside the window from closing it */}
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                <button className="popup-close" onClick={onClose}>X</button>

                <h2>{name}</h2>
                <img src={screenshot} alt={`Screenshot of ${name}`} />

                <div className="popup-section">
                    <h3>Tech used</h3>
                    <p>{tech}</p>
                </div>

                <div className="popup-section">
                    <h3>What it does</h3>
                    <p>{what}</p>
                </div>

                <div className="popup-section">
                    <h3>What I learned</h3>
                    <p>{learned}</p>
                </div>

                <div className="popup-section">
                    <h3>My role</h3>
                    <p>{role}</p>
                </div>

                <div className="popup-section">
                    <h3>Challenges I solved</h3>
                    <p>{challenges}</p>
                </div>

                <a className="popup-link" href={github} target="_blank" rel="noreferrer">
                    View code on GitHub
                    </a>
                </div>
            </div>
    );
}

export default Popup;