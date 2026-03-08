const PROJECTS = [
    {
        num: '01',
        title: 'Streaks E-Commerce',
        desc: 'A customized e-commerce platform featuring dynamic product listings, cart management, and a seamless checkout flow. Built with a focus on responsive design.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        live: 'https://streaks-60042708457.development.catalystserverless.in/app/index.html',
        hue: '',
        index: 1,
    },
    {
        num: '02',
        title: 'Bite Fast',
        desc: 'A visually engaging restaurant website designed to showcase menus and services. Implements smooth geometric layouts and interactive hover effects.',
        tech: ['HTML', 'CSS', 'UI Design'],
        live: '#',
        hue: 'hue-2',
        index: 2,
    },
    {
        num: '03',
        title: 'HealthBoost AI',
        desc: 'A full-stack AI-powered healthcare platform enabling digital clinic setup, AI medical assistant for 24/7 patient communication, and seamless patient journey management with HIPAA-compliant data handling.',
        tech: ['AI/ML', 'Node.js', 'Zoho Catalyst', 'Healthcare'],
        live: 'https://healthcare-60042708457.development.catalystserverless.in/app/index.html',
        hue: 'hue-3',
        index: 3,
    },
    {
        num: '04',
        title: 'Docket – Notes App',
        desc: 'A clean and minimal full-stack notes web app for capturing, organizing, and managing your notes efficiently. Features fast note creation and a distraction-free interface.',
        tech: ['JavaScript', 'Zoho Catalyst', 'REST API'],
        live: 'https://docket-noteswebapp-60042708457.development.catalystserverless.in/app/index.html',
        hue: 'hue-2',
        index: 4,
    },
    {
        num: '05',
        title: 'Ragava Editing Studio',
        desc: 'A sleek photography and videography studio website showcasing traditional photography, candid shoots, and videography services with an elegant portfolio layout.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Zoho Catalyst'],
        live: 'https://ragava-studio-60042708457.development.catalystserverless.in/app/index.html',
        hue: '',
        index: 5,
    },
];

export default function Projects() {
    return (
        <section id="projects" className="section-snap section">
            <div className="container">
                <h2 className="section-title reveal-text">Selected Works</h2>

                <div className="projects-stack-container">
                    {PROJECTS.map(({ num, title, desc, tech, live, hue, index }) => (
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
                                        <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">Live Demo</a>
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
