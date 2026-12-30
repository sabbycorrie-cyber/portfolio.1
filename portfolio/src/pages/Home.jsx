/* Home page */
import { Link } from "react-router-dom";

function Home() {
    return (
        <main className="page">
            <h1>Sabantho Corrie-Edghill</h1>
            <h2>Front-end developer and co-founder of Studio 246</h2>

            <p>
                I build websites, apps and games with React and JavaScript,
                from a first idea to something people can actually use.
            </p>

            <p>
                <Link className="home-link" to="/portfolio">See my projects</Link>
            </p>
        </main>
    );
}

export default Home;