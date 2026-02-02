
import React from 'react';
import { motion } from 'framer-motion';

const HistoryPanel = ({ history, onClear }) => {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>History</h2>
                {history.length > 0 && (
                    <button
                        onClick={onClear}
                        style={{
                            background: 'rgba(255,0,0,0.2)',
                            border: '1px solid rgba(255,0,0,0.3)',
                            color: '#ff4d4d',
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer'
                        }}
                    >
                        Clear All
                    </button>
                )}
            </div>

            <div style={{ display: 'grid', gap: '1rem', marginBottom: '4rem' }}>
                {history.length === 0 ? (
                    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                        No history yet. Start creating!
                    </div>
                ) : (
                    history.map((entry, index) => (
                        <motion.div
                            key={entry.id}
                            className="glass-panel"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            style={{ padding: '1.5rem', cursor: 'default' }}
                        >
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                                {new Date(entry.timestamp).toLocaleString()}
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <strong style={{ display: 'block', marginBottom: '0.2rem', color: 'var(--text-secondary)' }}>Input:</strong>
                                <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{entry.input}</div>
                            </div>
                            <div>
                                <strong style={{ display: 'block', marginBottom: '0.2rem', color: '#00F260' }}>Output:</strong>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {entry.output}
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default HistoryPanel;
