export default function About() {
    return (
        <section id="about" className="section-snap section">
            <div className="parallax-layer" data-speed="0.1" style={{ top: '20%', right: '-10%' }}>
                <div className="orb orb-3"></div>
            </div>

            <div className="container">
                <div className="about-grid">
                    <div className="about-intro sticky-element">
                        <h2 className="section-title-left reveal-text">Who I Am</h2>
                        <p className="large-text reveal-fade-up">
                            I am a Frontend Developer passionate about bridging the gap between design and engineering.
                        </p>
                    </div>

                    <div className="about-details">
                        <p className="reveal-fade-up delay-100">
                            With a strong foundation in Computer Science, I specialize in building responsive, accessible, and performant web applications.
                            My approach focuses on creating scalable frontend architectures and intuitive user interfaces.
                        </p>
                        <p className="reveal-fade-up delay-200" style={{ marginTop: '1rem' }}>
                            I enjoy solving complex problems, from optimizing rendering performance to automating workflows with AI agents.
                            I am currently open to opportunities where I can contribute to innovative products.
                        </p>

                        <div className="focus-areas">
                            <div className="focus-item reveal-scale">
                                <i className="fas fa-bolt focus-icon"></i>
                                <span>Performance</span>
                            </div>
                            <div className="focus-item reveal-scale delay-100">
                                <i className="fas fa-layer-group focus-icon"></i>
                                <span>Scalability</span>
                            </div>
                            <div className="focus-item reveal-scale delay-200">
                                <i className="fas fa-robot focus-icon"></i>
                                <span>Automation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
