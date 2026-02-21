import { useState, useEffect, useRef } from 'react';

const PHRASES = ['Digital Systems', 'Interactive UI', 'Web Experiences'];

export default function Hero() {
    const [displayText, setDisplayText] = useState('');
    const phraseIndex = useRef(0);
    const charIndex = useRef(0);
    const isDeleting = useRef(false);

    useEffect(() => {
        let timeout;

        function typeLoop() {
            const current = PHRASES[phraseIndex.current];
            let speed = 100;

            if (isDeleting.current) {
                setDisplayText(current.substring(0, charIndex.current - 1));
                charIndex.current--;
                speed = 50;
            } else {
                setDisplayText(current.substring(0, charIndex.current + 1));
                charIndex.current++;
                speed = 100;
            }

            if (!isDeleting.current && charIndex.current === current.length) {
                isDeleting.current = true;
                speed = 2000;
            } else if (isDeleting.current && charIndex.current === 0) {
                isDeleting.current = false;
                phraseIndex.current = (phraseIndex.current + 1) % PHRASES.length;
                speed = 500;
            }

            timeout = setTimeout(typeLoop, speed);
        }

        const initial = setTimeout(typeLoop, 1000);
        return () => { clearTimeout(initial); clearTimeout(timeout); };
    }, []);

    return (
        <section id="hero" className="section-snap hero">
            <div className="parallax-layer background-layer" data-speed="0.2">
                <div className="orb orb-1"></div>
                <div className="orb orb-2"></div>
            </div>

            <div className="container hero-content text-center">
                <div className="reveal-text-wrapper">
                    <span className="hero-subtitle glow-text">Frontend Design &amp; Engineering</span>
                </div>

                <h1 className="hero-title">
                    <span className="block-reveal">Building Scalable</span><br />
                    <span className="block-reveal gradient-text type-target">{displayText}</span>
                    <span className="typing-cursor"></span>
                </h1>

                <p className="hero-desc reveal-fade-up">
                    I craft high-performance web applications with a focus on clean architecture, modern UI, and automation.
                </p>

                <div className="cta-group reveal-fade-up delay-200">
                    <a href="#projects" className="btn btn-primary magnet-btn"
                        onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                        View Projects
                    </a>
                    <a href="#contact" className="btn btn-glass magnet-btn"
                        onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                        Contact Me
                    </a>
                </div>
            </div>

            {/* Scroll indicator outside hero-content so it anchors to the section bottom */}
            <div className="hero-scroll-indicator reveal-fade-up delay-300">
                <span>Scroll</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    );
}
