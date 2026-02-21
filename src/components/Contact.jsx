import { useState } from 'react';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! (Connect a backend to make this functional.)');
        setForm({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="section-snap section contact-section">
            <div className="container">
                <div className="contact-split">
                    <div className="contact-text">
                        <h2 className="section-title-left reveal-text">Let's Collaborate</h2>
                        <p className="large-text reveal-fade-up">
                            Have a project in mind?<br />
                            I'm available for freelance work and full-time opportunities.
                        </p>
                        <p className="contact-email reveal-fade-up delay-100">
                            vibinwebdesigner@gmail.com
                        </p>
                    </div>

                    <div className="contact-form-wrapper reveal-scale">
                        <form id="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group scroll-input">
                                <input
                                    type="text"
                                    id="name"
                                    className="form-input"
                                    placeholder=" "
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                />
                                <label htmlFor="name" className="form-label">Name</label>
                                <div className="input-border"></div>
                            </div>

                            <div className="form-group scroll-input delay-100">
                                <input
                                    type="email"
                                    id="email"
                                    className="form-input"
                                    placeholder=" "
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                />
                                <label htmlFor="email" className="form-label">Email</label>
                                <div className="input-border"></div>
                            </div>

                            <div className="form-group scroll-input delay-200">
                                <input
                                    type="text"
                                    id="message"
                                    className="form-input"
                                    placeholder=" "
                                    required
                                    value={form.message}
                                    onChange={handleChange}
                                />
                                <label htmlFor="message" className="form-label">Message</label>
                                <div className="input-border"></div>
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn magnet-btn">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
