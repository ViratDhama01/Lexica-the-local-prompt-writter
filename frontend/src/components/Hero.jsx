
import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ onStart }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
                className="glass-panel p-12 max-w-4xl w-full relative overflow-hidden"
                style={{ padding: '4rem', maxWidth: '900px', width: '100%', position: 'relative', overflow: 'hidden' }}
            >
                {/* Background blobs for "Liquid" effect */}
                <div style={{
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 50%)',
                    animation: 'rotate 20s linear infinite',
                    zIndex: 0
                }} />

                <motion.h1
                    className="text-6xl font-bold mb-6 relative z-10"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}
                >
                    Prompt Engineering, <br />
                    <span className="gradient-text">Perfected.</span>
                </motion.h1>

                <motion.p
                    className="text-xl mb-12 text-secondary max-w-2xl mx-auto relative z-10"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}
                >
                    Transform basic ideas into professional-grade AI prompts using our advanced
                    6-step optimization engine.
                </motion.p>

                <motion.button
                    onClick={onStart}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 198, 255, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        background: 'var(--primary-gradient)',
                        border: 'none',
                        padding: '1rem 3rem',
                        fontSize: '1.2rem',
                        fontWeight: 600,
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        position: 'relative',
                        zIndex: 10
                    }}
                >
                    Get Started
                </motion.button>
            </motion.div>
        </div>
    );
};

export default Hero;
