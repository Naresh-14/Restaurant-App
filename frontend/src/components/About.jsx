import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Utensils, Award } from 'lucide-react';
import './About.css';
import chefImg from '../assets/chef.png';

const About = () => {
    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <div className="about-grid">
                    <motion.div
                        className="about-image"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="image-frame">
                            <img src={chefImg} alt="Our Master Chef" />
                            <div className="experience-badge">
                                <span className="years">15+</span>
                                <span className="text">Years of Excellence</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-content"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-gold subtitle">Our Story</h3>
                        <h2 className="section-title">A Tradition of Culinary Excellence</h2>
                        <p>
                            Founded with a passion for exceptional flavors and premium service, Lumière
                            has become a sanctuary for those who seek the extraordinary. Our journey
                            started in the heart of the city, bringing together traditional techniques
                            and modern innovation.
                        </p>
                        <p>
                            Every ingredient is hand-selected from the finest local markets, ensuring
                            that every dish we serve meeting the highest standards of quality and taste.
                        </p>

                        <div className="features">
                            <div className="feature">
                                <ShieldCheck className="feature-icon" />
                                <div>
                                    <h4>Quality & Hygiene</h4>
                                    <p>Certified standards of cleanliness and food safety.</p>
                                </div>
                            </div>
                            <div className="feature">
                                <Award className="feature-icon" />
                                <div>
                                    <h4>Master Chefs</h4>
                                    <p>Guided by Michelin-star expertise and passion.</p>
                                </div>
                            </div>
                            <div className="feature">
                                <Utensils className="feature-icon" />
                                <div>
                                    <h4>Authentic Taste</h4>
                                    <p>Original recipes passed down through generations.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
