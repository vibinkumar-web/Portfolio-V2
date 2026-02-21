const SKILLS = {
    'Frontend & UI': [
        { icon: 'fab fa-html5', label: 'HTML5' },
        { icon: 'fab fa-css3-alt', label: 'CSS3' },
        { icon: 'fab fa-js', label: 'JavaScript' },
        { icon: 'fab fa-react', label: 'React.js' },
        { icon: 'fas fa-code', label: 'TypeScript' },
        { icon: 'fas fa-wind', label: 'Tailwind' },
        { icon: 'fas fa-mobile-alt', label: 'Responsive' },
        { icon: 'fas fa-paint-brush', label: 'UI Design' },
    ],
    'Development & Backend': [
        { icon: 'fab fa-python', label: 'Python' },
        { icon: 'fas fa-server', label: 'API Integration' },
        { icon: 'fas fa-database', label: 'MySQL' },
        { icon: 'fab fa-git-alt', label: 'Git' },
        { icon: 'fab fa-docker', label: 'Docker' },
        { icon: 'fab fa-node', label: 'Node.js' },
    ],
    'Testing & Automation': [
        { icon: 'fas fa-vial', label: 'Playwright' },
        { icon: 'fas fa-check-circle', label: 'Vitest' },
        { icon: 'fas fa-robot', label: 'AI Agents' },
        { icon: 'fas fa-cogs', label: 'Automation' },
    ],
};

const DELAYS = ['', 'delay-100', 'delay-200', 'delay-300'];

export default function Skills() {
    return (
        <section id="skills" className="section-snap section">
            <div className="container">
                <h2 className="section-title reveal-text">Technical Expertise</h2>

                <div className="skills-wrapper">
                    {Object.entries(SKILLS).map(([category, skills]) => (
                        <div className="skill-category" key={category}>
                            <h3 className="category-title reveal-fade-right">{category}</h3>
                            <div className="skills-grid">
                                {skills.map(({ icon, label }, i) => (
                                    <div className={`skill-card reveal-pop ${DELAYS[i % 4]}`} key={label}>
                                        <i className={`${icon} skill-icon`}></i>
                                        <span>{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
