const PROJECTS = [
    {
        num: '01',
        title: 'Streaks E-Commerce',
        desc: 'A customized e-commerce platform featuring dynamic product listings, cart management, and a seamless checkout flow. Built with a focus on responsive design.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/vibinkumar-web/Front-End-1.git',
        live: '#',
        hue: '',
        index: 1,
    },
    {
        num: '02',
        title: 'Bite Fast',
        desc: 'A visually engaging restaurant website designed to showcase menus and services. Implements smooth geometric layouts and interactive hover effects.',
        tech: ['HTML', 'CSS', 'UI Design'],
        github: 'https://github.com/vibinkumar-web/Front-End-2.git',
        live: '#',
        hue: 'hue-2',
        index: 2,
    },
    {
        num: '03',
        title: 'AI Web Dashboard',
        desc: 'A futuristic admin dashboard UI for an AI application. Features dark mode aesthetics, data visualization components, and modular layout.',
        tech: ['React', 'Tailwind', 'Dashboard'],
        github: 'https://github.com/vibinkumar-web/Front-End-3.git',
        live: '#',
        hue: 'hue-3',
        index: 3,
    },
    {
        num: '04',
        title: 'Finance Tracker App',
        desc: 'A personal finance management tool with real-time expense tracking, budget visualization charts, and multi-currency support.',
        tech: ['Vue.js', 'Firebase', 'Chart.js'],
        github: '#',
        live: '#',
        hue: 'hue-2',
        index: 4,
    },
];

export default function Projects() {
    return (
        <section id="projects" className="section-snap section">
            <div className="container">
                <h2 className="section-title reveal-text">Selected Works</h2>

                <div className="projects-stack-container">
                    {PROJECTS.map(({ num, title, desc, tech, github, live, hue, index }) => (
                        <div className="sticky-card" style={{ '--i': index }} key={num}>
                            <div className="project-content">
                                <span className="project-number">{num}</span>
                                <div className="project-info">
                                    <h3 className="gradient-text">{title}</h3>
                                    <p className="project-desc">{desc}</p>
                                    <div className="tech-stack">
                                        {tech.map((t) => (
                                            <span className="tech-badge" key={t}>{t}</span>
                                        ))}
                                    </div>
                                    <div className="project-links">
                                        <a href={github} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm">
                                            <i className="fab fa-github"></i> Source
                                        </a>
                                        <a href={live} className="btn btn-primary btn-sm">Live Demo</a>
                                    </div>
                                </div>
                                <div className="project-visual">
                                    <div className={`visual-placeholder${hue ? ' ' + hue : ''}`}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
