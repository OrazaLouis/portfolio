function Footer() {
    return (
        <footer>

        <div className="footer-container">

            <div className="footer-brand">

                <h3>
                    Louis<span>Dev</span>
                </h3>

                <p>
                    Frontend Developer &amp; Microbiologist.
                    Creating clean, data-driven web solutions
                    from Makurdi, Nigeria.
                </p>

            </div>

            <div className="footer-links">

                <div className="footer-links-group">

                    <h4>Explore</h4>

                    <ul>
                        <li><a href="#hero">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>

                </div>

                <div className="footer-links-group">

                    <h4>Connect</h4>

                    <ul>
                        <li>
                            <a
                                href="https://github.com/orazalouis"
                                target="_blank"
                                rel="noopener noreferrer">
                                GitHub
                            </a>
                        </li>

                        <li>
                            <a
                                href="https://www.linkedin.com/in/oraza-chianen-louis-20b604359/"
                                target="_blank"
                                rel="noopener noreferrer">
                                LinkedIn
                            </a>
                        </li>

                        <li>
                            <a
                                href="https://x.com/Louisoraza"
                                target="_blank"
                                rel="noopener noreferrer">
                                X / Twitter
                            </a>
                        </li>

                        <li>
                            <a href="mailto:orazalouis@gmail.com">
                                Email
                            </a>
                        </li>
                    </ul>

                </div>

            </div>

        </div>

        <div className="footer-bottom">

            <p>
                &copy; 2026 Oraza Chianen Louis. All rights reserved.
            </p>

            <p>
                Built with passion at LouisDev, Benue State. Nigeria.
            </p>

        </div>

        </footer>
    );
}

export default Footer;
