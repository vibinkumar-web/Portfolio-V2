import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollAnimation from './hooks/useScrollAnimation';
import useScrollSpy from './hooks/useScrollSpy';
import useParallax from './hooks/useParallax';
import useMagneticButton from './hooks/useMagneticButton';

function App() {
    const scrollContainerRef = useRef(null);

    useScrollAnimation(scrollContainerRef);
    useScrollSpy(scrollContainerRef);
    useParallax(scrollContainerRef);
    useMagneticButton();

    return (
        <div className="scroll-container" ref={scrollContainerRef} id="scroll-container">
            <Navbar scrollContainerRef={scrollContainerRef} />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
