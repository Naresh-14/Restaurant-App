import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>
            <div
                className="hero-bg"
                style={{ backgroundImage: `url(${heroBg})` }}
            ></div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="hero-subtitle">Welcome to Lumière</h2>
                    <h1 className="hero-title">Experience Taste <br /><span>Like Never Before</span></h1>
                    <p className="hero-description">
                        Experience the art of fine dining where every plate tells a story of passion,
                        precision, and premium ingredients.
                    </p>
                    <div className="hero-btns">
                        <a href="#menu" className="btn btn-primary">View Menu</a>
                        <a href="#reservations" className="btn btn-outline">Book Table</a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="mouse"></div>
                <span>Scroll Down</span>
            </motion.div>
        </section>
    );
};

export default Hero;
