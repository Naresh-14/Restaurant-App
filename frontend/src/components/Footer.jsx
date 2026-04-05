import React from 'react';
import { Utensils } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <Utensils className="footer-logo" />
                        <span>LUMIÈRE</span>
                    </div>
                    <div className="footer-links">
                        <a href="#home">Home</a>
                        <a href="#menu">Menu</a>
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                    </div>
                    <div className="footer-copy">
                        &copy; {new Date().getFullYear()} Lumière Restaurant. All rights Reserved.
                        <br />
                        <span>Created with Passion for Fine Dining.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
