const SOCIAL = [
    { href: 'https://github.com/vibinkumar-web', icon: 'fab fa-github', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/vibin-kumar-a62a692a4', icon: 'fab fa-linkedin', label: 'LinkedIn' },
    { href: 'https://wa.me/6374765266', icon: 'fab fa-whatsapp', label: 'WhatsApp' },
    { href: 'mailto:vibinwebdesigner@gmail.com', icon: 'fas fa-envelope', label: 'Email' },
];

export default function Footer() {
    return (
        <footer className="footer-section">
            <div className="container footer-content">
                <div className="social-links">
                    {SOCIAL.map(({ href, icon, label }) => (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith('mailto') ? '_self' : '_blank'}
                            rel="noreferrer"
                            className="social-icon magnet-btn"
                            aria-label={label}
                        >
                            <i className={icon}></i>
                        </a>
                    ))}
                </div>
                <div className="footer-bottom">
                    <p className="copyright">&copy; 2026 Vibin Kumar. Built with code &amp; passion.</p>
                </div>
            </div>
        </footer>
    );
}
