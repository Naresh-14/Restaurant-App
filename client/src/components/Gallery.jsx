import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import './Gallery.css';

import g1 from '../assets/dish-veg.png';
import g2 from '../assets/dish-nonveg.png';
import g3 from '../assets/dish-starter.png';
import g4 from '../assets/dish-dessert.png';
import g5 from '../assets/hero-bg.png';
import g6 from '../assets/chef.png';

const Gallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);

    const images = [
        { id: 1, src: g1, title: 'Summer Salad' },
        { id: 2, src: g2, title: 'Wagyu Beef' },
        { id: 3, src: g3, title: 'Appetizer Platter' },
        { id: 4, src: g4, title: 'Lava Cake' },
        { id: 5, src: g5, title: 'Dining Room' },
        { id: 6, src: g6, title: 'Chef at Work' },
    ];

    return (
        <section id="gallery" className="section-padding gallery-section">
            <div className="container">
                <h3 className="text-gold subtitle text-center">Visual Memories</h3>
                <h2 className="section-title">Our Gallery</h2>

                <div className="gallery-grid">
                    {images.map((img) => (
                        <motion.div
                            key={img.id}
                            className="gallery-item"
                            whileHover={{ scale: 1.02 }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            onClick={() => setSelectedImg(img)}
                        >
                            <img src={img.src} alt={img.title} />
                            <div className="gallery-overlay">
                                <Maximize2 color="#fff" />
                                <span>{img.title}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedImg && (
                        <motion.div
                            className="lightbox"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <button
                                className="close-btn"
                                onClick={() => setSelectedImg(null)}
                            >
                                <X size={40} />
                            </button>
                            <motion.img
                                src={selectedImg.src}
                                alt={selectedImg.title}
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.8 }}
                            />
                            <div className="lightbox-caption">{selectedImg.title}</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Gallery;
