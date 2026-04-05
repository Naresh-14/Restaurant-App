import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Share2, MessageCircle, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await fetch('http://localhost:5001/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setSubmitted(false), 5000);
            } else {
                const data = await response.json();
                setError(data.error || "Failed to send message.");
            }
        } catch (err) {
            console.error("Error sending message:", err);
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <section id="contact" className="section-padding contact-section">
            <div className="container">
                <h3 className="text-gold subtitle text-center">Get In Touch</h3>
                <h2 className="section-title">Contact Us</h2>

                <div className="contact-grid">
                    <motion.div
                        className="contact-info-cards"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="contact-card glass">
                            <MapPin className="contact-icon" />
                            <h4>Location</h4>
                            <p>123 Luxury Avenue, Culinary District, Metropolis, NY 10012</p>
                        </div>

                        <div className="contact-card glass">
                            <Phone className="contact-icon" />
                            <h4>Call Us</h4>
                            <p>+1 234 567 890</p>
                            <p>+1 987 654 321</p>
                        </div>

                        <div className="contact-card glass">
                            <Mail className="contact-icon" />
                            <h4>Email</h4>
                            <p>info@lumiere.com</p>
                            <p>reservations@lumiere.com</p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form-container glass"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your Email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <textarea
                                    name="message"
                                    placeholder="Your Message"
                                    rows="5"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary submit-btn">
                                {submitted ? "Message Sent!" : "Send Message"}
                                <Send size={18} style={{ marginLeft: '10px' }} />
                            </button>
                            {error && <p className="error-msg" style={{ color: '#ff4d4d', marginTop: '10px' }}>{error}</p>}
                        </form>
                    </motion.div>
                </div>

                <div className="social-footer">
                    <h3>Follow Lumière on Social</h3>
                    <div className="social-links">
                        <a href="#" className="social-icon"><Globe /></a>
                        <a href="#" className="social-icon"><Share2 /></a>
                        <a href="#" className="social-icon"><MessageCircle /></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
