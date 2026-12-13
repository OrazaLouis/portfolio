import { useState } from "react";
const louis = "././assets/images/louis.jpeg";


function Home() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <header>
                <div className="nav-container">

                    <a href="#hero" className="logo">
                        Louis<span>Dev</span>
                    </a>

                    <button
                        type="button"
                        className={`menu-toggle${menuOpen ? " open" : ""}`}
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls="main-navigation"
                        onClick={() => setMenuOpen((open) => !open)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <nav id="main-navigation" className={menuOpen ? "open" : ""}>
                        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
                        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
                        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                    </nav>

                </div>
            </header>


            <section id="hero" className="hero">

                <div className="hero-copy">
                    <div className="hero-badge">
                        Available for Frontend Roles
                    </div>

                    <h1>
                        Hi, I'm <span>Oraza Chianen Louis Front End And Aspiring Full-Stack Developer</span>
                    </h1>

                    <p>
                        A Frontend Developer who blends scientific precision
                        with modern web technologies. Transforming ideas into
                        clean, functional digital realities.
                    </p>
                </div>

                <div className="hero-portrait">
                    <img src={louis} alt="Oraza Chianen Louis" />
                </div>

            </section>


            <section id="about">

                <h2>About Me</h2>

                <div className="about-grid">

                    <div className="about-card">

                        <p>
                            My name is <span>Oraza Chianen Louis</span>, a graduate of <span>Microbiology
                            from Benue State University, Makurdi, Benue State, Nigeria</span>. I
                            am a passionate technology enthusiast, <span>Front-End Developer</span>,
                            and aspiring Python Developer with a strong interest in creating
                            responsive, user-friendly, and visually appealing web applications.

                            My professional journey includes working as a classroom teacher at
                            <span>Government Secondary School, Kekura, Nasarawa State</span>, where I
                            developed valuable communication, leadership, teamwork, and problem-solving
                            skills. I also gained professional and educational experience through my
                            involvement with the <span>Global Partnership for Education (GPE) under Save
                            the Children International.</span>

                            Currently, I am further developing my technical expertise at <span>Bluevase, Makurdi,
                            Benue State,</span> where I have acquired practical knowledge of <span>HTML, CSS, JavaScript, React, 
                            GitHUB, Git, MongoDB</span>. I am also learning <span>Python programming</span> to broaden my software development
                            skills and explore opportunities in different areas of technology.

                            I am committed to continuous learning, professional development, and leveraging technology
                            to solve real-world problems. My goal is to build impactful digital solutions, collaborate with
                            innovative teams, and grow into a well-rounded software developer capable of contributing meaningfully
                            to the technology industry.
                        </p>

                        <div className="location-tag">
                            Based in Makurdi, Benue State, Nigeria
                        </div>

                    </div>

                </div>

            </section>

            <section id="skills">

                <h2>Skills</h2>

                <div className="skills-grid">

                    <div className="skill-item">
                        <span className="skill-name">HTML</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">CSS3 &amp; Layouts</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">JavaScript</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">React.js</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">Python</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">GitHUB</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">Git</span>
                    </div>

                    <div className="skill-item">
                        <span className="skill-name">MongoDB</span>
                        <span className="learning-tag">
                            Learning at Bluevase
                        </span>
                    </div>

                </div>

            </section>


            <section id="projects">

                <h2>Featured Work</h2>

                <div className="projects-grid">


                    <div className="project-card">

                        <h3>Portfolio Website</h3>

                        <p>
                            A sleek, interactive portfolio designed to showcase
                            my capabilities, built with pure HTML, modern CSS
                            variables, javascript, React, and clean structure.
                        </p>

                        <div className="project-tech">
                            HTML &bull; CSS, JavaScript, React, Python, MongoDB
                        </div>

                    </div>

                    <div className="project-card">

                        <h3>RentNaija</h3>

                        <p>
                            A rental website project. Visit the live site to explore it.
                        </p>

                        <a
                            href="https://rent-naija-pink.vercel.app/"
                            className="project-link"
                            target="_blank"
                            rel="noopener noreferrer">
                            Visit Website
                        </a>

                    </div>
                    <div className="project-card">

                        <h3>Nexus Bank</h3>

                        <p>
                            A Nexus bank template project. Visit the live site to explore it.
                        </p>

                        <a
                            href="https://nexus-one-amber-51.vercel.app"
                            className="project-link"
                            target="_blank"
                            rel="noopener noreferrer">
                            Visit Website
                        </a>

                    </div>

                    <div className="project-card">

                        <h3>Kwande Local Government Area</h3>

                        <p>
                            A website project showcasing Kwande Local Government Area.
                            View the project on Vercel.
                        </p>

                        <a
                            href="https://kwande-local-gov-area.vercel.app"
                            className="project-link"
                            target="_blank"
                            rel="noopener noreferrer">
                            View Project
                        </a>

                    </div>

                </div>

            </section>

            <section id="contact">

                <h2>Get In Touch</h2>

                <div className="contact-container">

                    <p>
                        Have a project idea or an opportunity to discuss?
                        Feel free to reach out. I'd be happy to connect.
                    </p>

                    <div className="contact-actions">
                        <a
                            href="mailto:orazalouis@gmail.com"
                            className="cta-btn">
                            Send Me an Email
                        </a>

                        <a
                            href="https://wa.me/2348167770789?text=Hello%20Oraza%2C%20I%20would%20love%20to%20connect%20with%20you%20about%20a%20project."
                            className="cta-btn whatsapp-btn"
                            target="_blank"
                            rel="noopener noreferrer">
                            WhatsApp Me
                        </a>
                    </div>

                </div>


            </section>
        </>
    );
}

export default Home;