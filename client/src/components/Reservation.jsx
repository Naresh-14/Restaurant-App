import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Users, Calendar, Clock } from 'lucide-react';
import './Reservation.css';

const Reservation = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: '2'
    });

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await fetch('http://localhost:5001/api/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData({ name: '', phone: '', date: '', time: '', guests: '2' });
                setTimeout(() => setSubmitted(false), 5000);
            } else {
                const data = await response.json();
                setError(data.error || "Failed to book reservation.");
            }
        } catch (err) {
            console.error("Error booking reservation:", err);
            setError("Something went wrong. Please try again.");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="reservations" className="section-padding reservation-section">
            <div className="container">
                <div className="reservation-grid glass">
                    <motion.div
                        className="reservation-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-gold subtitle">Reservation</h3>
                        <h2 className="section-title">Book Your Table</h2>
                        <p>
                            Join us for an unforgettable dining experience. Whether it's a
                            romantic evening or a business gathering, we ensure every detail
                            is perfect.
                        </p>
                        <div className="contact-small">
                            <p>For urgent bookings, call us:</p>
                            <h3>+1 234 567 890</h3>
                        </div>
                    </motion.div>

                    <motion.form
                        className="reservation-form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="form-grid">
                            <div className="input-group">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group icon-input">
                                <Calendar className="input-icon" size={18} />
                                <input
                                    type="date"
                                    name="date"
                                    required
                                    value={formData.date}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group icon-input">
                                <Clock className="input-icon" size={18} />
                                <input
                                    type="time"
                                    name="time"
                                    required
                                    value={formData.time}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group icon-input">
                                <Users className="input-icon" size={18} />
                                <select name="guests" value={formData.guests} onChange={handleChange}>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 10].map(n => (
                                        <option key={n} value={n}>{n} Guests</option>
                                    ))}
                                    <option value="10+">10+ Guests</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn">
                            {submitted ? "Reservation Sent!" : "Book Table Now"}
                            <Send size={18} style={{ marginLeft: '10px' }} />
                        </button>

                        {submitted && (
                            <motion.p
                                className="success-msg"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                Thank you! We'll confirm your booking shortly.
                            </motion.p>
                        )}
                        {error && (
                            <motion.p
                                className="error-msg"
                                style={{ color: '#ff4d4d', marginTop: '10px' }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                {error}
                            </motion.p>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Reservation;
