
import React from 'react';
import { motion } from 'framer-motion';

const Navbar = ({ currentView, setCurrentView, theme, toggleTheme }) => {
    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'demo', label: 'Demo' },
        { id: 'reviews', label: 'Reviews' },
        { id: 'history', label: 'History' },
    ];

    return (
        <motion.nav
            className="glass-panel"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 2rem',
                margin: '1rem',
                borderRadius: 'var(--radius-md)',
            }}
        >
            <motion.div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setCurrentView('home')}
                whileHover={{ scale: 1.05 }}
                style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
            >
                {/* Custom Silicon Professional SVG Logo */}
                <div style={{
                    width: '50px',
                    height: '50px',
                    filter: 'drop-shadow(0 0 10px rgba(0, 198, 255, 0.4))'
                }}>
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#00C6FF" />
                                <stop offset="100%" stopColor="#0072FF" />
                            </linearGradient>
                        </defs>
                        {/* Abstract Tech Layout */}
                        <rect x="20" y="20" width="60" height="60" rx="15" stroke="url(#logoGradient)" strokeWidth="8" />
                        <path d="M50 20 L50 45 M50 55 L50 80 M20 50 L45 50 M55 50 L80 50" stroke="url(#logoGradient)" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="50" cy="50" r="8" fill="url(#logoGradient)" />
                    </svg>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{
                        fontWeight: 800,
                        fontSize: '1.8rem',
                        letterSpacing: '-1px',
                        lineHeight: 1,
                        background: theme === 'dark' ? 'linear-gradient(to right, #fff, #a5a5a5)' : 'linear-gradient(to right, #000, #444)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        LEXICA
                    </span>
                    <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--text-secondary)',
                        letterSpacing: '2px',
                        textTransform: 'uppercase'
                    }}>
                        DHAMA GROUP
                    </span>
                </div>
            </motion.div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginRight: '1rem' }}>
                    {navItems.map((item) => (
                        <motion.button
                            key={item.id}
                            onClick={() => setCurrentView(item.id)}
                            whileHover={{ scale: 1.05, backgroundColor: 'var(--glass-highlight)' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                background: currentView === item.id ? 'var(--glass-highlight)' : 'transparent',
                                border: currentView === item.id ? '1px solid var(--text-tertiary)' : 'none',
                                padding: '0.5rem 1.2rem',
                                borderRadius: 'var(--radius-sm)',
                                color: currentView === item.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                                cursor: 'pointer',
                                fontWeight: 500,
                                fontSize: '0.9rem',
                                transition: 'all 0.2s',
                            }}
                        >
                            {item.label}
                        </motion.button>
                    ))}
                </div>

                <motion.button
                    onClick={toggleTheme}
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-primary)'
                    }}
                >
                    {theme === 'dark' ? '☀️' : '🌙'}
                </motion.button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
