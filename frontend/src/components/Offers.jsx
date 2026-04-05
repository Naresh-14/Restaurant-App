import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Zap } from 'lucide-react';
import './Offers.css';

const Offers = () => {
    const deals = [
        {
            id: 1,
            title: 'Romantic Dinner',
            desc: 'Exclusive table setup with premium wine and 5-course meal.',
            price: '$120/couple',
            icon: <Sparkles className="deal-icon" />,
            color: '#D4AF37'
        },
        {
            id: 2,
            title: 'Business Brunch',
            desc: 'High-speed Wi-Fi, private cabin and gourmet brunch selection.',
            price: '$35/person',
            icon: <Calendar className="deal-icon" />,
            color: '#FF8C00'
        },
        {
            id: 3,
            title: 'Weekend Special',
            desc: 'Get flat 20% off on exotic seafood platters every weekend.',
            price: '20% OFF',
            icon: <Zap className="deal-icon" />,
            color: '#FFCC00'
        }
    ];

    return (
        <section className="section-padding offers-section">
            <div className="container">
                <h3 className="text-gold subtitle text-center">Exclusive Privileges</h3>
                <h2 className="section-title">Special Offers</h2>

                <div className="offers-grid">
                    {deals.map((deal) => (
                        <motion.div
                            key={deal.id}
                            className="offer-card glass"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <div className="offer-glow" style={{ background: deal.color }}></div>
                            <div className="deal-icon-wrapper">
                                {deal.icon}
                            </div>
                            <h4>{deal.title}</h4>
                            <p>{deal.desc}</p>
                            <div className="deal-price">{deal.price}</div>
                            <button className="btn-book">Grab Offer</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Offers;
