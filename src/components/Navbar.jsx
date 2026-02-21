import { useState, useEffect, useRef } from 'react';

const NAV_LINKS = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar({ scrollContainerRef }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('#hero');

    // Navbar scroll effect
    useEffect(() => {
        const container = scrollContainerRef?.current;
        if (!container) return;

        const handleScroll = () => {
            setScrolled(container.scrollTop > 50);
        };
        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, [scrollContainerRef]);

    // Smooth scroll handler
    const handleNavClick = (e, href) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            setMenuOpen(false);
            setActiveLink(href);
        }
    };

    return (
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
            <div className="container nav-container">
                <a
                    href="#hero"
                    className="logo gradient-text"
                    onClick={(e) => handleNavClick(e, '#hero')}
                >
                    Vibin Kumar.
                </a>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>

                <ul className={`nav-links${menuOpen ? ' active' : ''}`} id="nav-links">
                    {NAV_LINKS.map(({ href, label }) => (
                        <li key={href}>
                            <a
                                href={href}
                                className={`nav-link${activeLink === href ? ' active' : ''}`}
                                onClick={(e) => handleNavClick(e, href)}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
