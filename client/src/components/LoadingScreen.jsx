import React from 'react';
import { motion } from 'framer-motion';
import { Utensils } from 'lucide-react';

const LoadingScreen = () => {
    return (
        <motion.div
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: '#0A0A0A',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999
            }}
        >
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                <Utensils size={60} color="#D4AF37" />
            </motion.div>
            <motion.h2
                style={{
                    color: '#D4AF37',
                    fontFamily: "'Playfair Display', serif",
                    marginTop: '20px',
                    letterSpacing: '4px'
                }}
            >
                LUMIÈRE
            </motion.h2>
        </motion.div>
    );
};

export default LoadingScreen;
