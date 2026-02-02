
import React from 'react';
import { motion } from 'framer-motion';

const Reviews = () => {
    const reviews = [
        {
            id: 1,
            name: "Aarav Patel",
            role: "Content Creator",
            photo: "https://randomuser.me/api/portraits/men/32.jpg",
            rating: 5,
            comment: "Lexica has completely transformed my workflow. The prompts are precise and the results are consistently amazing. Dhama Group really nailed it!"
        },
        {
            id: 2,
            name: "Diya Sharma",
            role: "UX Designer",
            photo: "https://randomuser.me/api/portraits/women/68.jpg",
            rating: 5,
            comment: "The iOS 26 liquid design is just breathtaking. It feels like using a tool from the future. Best prompt optimizer hands down."
        },
        {
            id: 3,
            name: "Rohan Gupta",
            role: "AI Researcher",
            photo: "https://randomuser.me/api/portraits/men/86.jpg",
            rating: 5,
            comment: "Finally, a tool that understands context! The 6-step framework is a game changer for professional prompting."
        }
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '3rem' }}
            >
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Loved by <span className="gradient-text">Innovators</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                    See what our community is building with Lexica.
                </p>
            </motion.div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                marginBottom: '2rem'
            }}>
                {/* Render first two reviews normally */}
                {reviews.slice(0, 2).map((review, index) => (
                    <motion.div
                        key={review.id}
                        className="glass-panel"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        style={{ padding: '2rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <img
                                src={review.photo}
                                alt={review.name}
                                style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--glass-border)' }}
                            />
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{review.name}</div>
                                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>{review.role}</div>
                            </div>
                        </div>
                        <div style={{ color: '#FFD700', marginBottom: '1rem' }}>{'★'.repeat(review.rating)}</div>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic' }}>"{review.comment}"</p>
                    </motion.div>
                ))}
            </div>

            {/* Render the 3rd review centered and floating */}
            {reviews[2] && (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <motion.div
                        key={reviews[2].id}
                        className="glass-panel"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: [0, -10, 0] // Floating animation
                        }}
                        transition={{
                            delay: 0.3,
                            y: {
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                        style={{
                            padding: '2rem',
                            maxWidth: '500px',
                            width: '100%',
                            border: '1px solid rgba(0, 198, 255, 0.3)',
                            boxShadow: '0 10px 40px rgba(0, 198, 255, 0.1)'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <img
                                src={reviews[2].photo}
                                alt={reviews[2].name}
                                style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #00C6FF' }}
                            />
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{reviews[2].name}</div>
                                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>{reviews[2].role}</div>
                            </div>
                        </div>
                        <div style={{ color: '#FFD700', marginBottom: '1rem' }}>{'★'.repeat(reviews[2].rating)}</div>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic' }}>"{reviews[2].comment}"</p>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Reviews;
