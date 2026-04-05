import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Menu.css';
import vegImg from '../assets/dish-veg.png';
import nonVegImg from '../assets/dish-nonveg.png';
import starterImg from '../assets/dish-starter.png';
import dessertImg from '../assets/dish-dessert.png';

const imageMap = {
    'dish-veg.png': vegImg,
    'dish-nonveg.png': nonVegImg,
    'dish-starter.png': starterImg,
    'dish-dessert.png': dessertImg
};

const MenuSection = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Veg', 'Non-Veg', 'Starters', 'Desserts'];

    useEffect(() => {
        fetch('http://localhost:5001/api/menu')
            .then(res => res.json())
            .then(data => {
                setMenuItems(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching menu:", err);
                setLoading(false);
            });
    }, []);

    const filteredItems = activeCategory === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        <section id="menu" className="section-padding menu-section">
            <div className="container">
                <h3 className="text-gold subtitle text-center">Our Culinary Delights</h3>
                <h2 className="section-title">Discover Our Menu</h2>

                <div className="menu-categories">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="menu-grid">
                    {loading ? (
                        <div className="text-center w-full">Loading menu...</div>
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {filteredItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    className="menu-card glass"
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="menu-card-img">
                                        <img src={imageMap[item.image] || vegImg} alt={item.name} />
                                        <div className="price-tag">{item.price}</div>
                                    </div>
                                    <div className="menu-card-info">
                                        <h4>{item.name}</h4>
                                        <p>{item.description}</p>
                                        <button className="add-to-cart">Order Now</button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MenuSection;
