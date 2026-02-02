
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const PromptDemo = ({ history, setHistory }) => {
    const [inputPrompt, setInputPrompt] = useState('');
    const [optimizedPrompt, setOptimizedPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedModel, setSelectedModel] = useState('gemma3:4b');

    const handleSubmit = async () => {
        if (!inputPrompt.trim()) return;

        setLoading(true);
        try {
            // Use config or env later, hardcoded for now as per previous plan
            const response = await axios.post('http://localhost:8000/generate', {
                raw_prompt: inputPrompt,
                model: selectedModel
            });

            const result = response.data.optimized_prompt;
            setOptimizedPrompt(result);

            // Add to history
            const newEntry = {
                id: Date.now(),
                input: inputPrompt,
                output: result,
                timestamp: new Date().toISOString()
            };
            // Keep only last 20
            setHistory(prev => [newEntry, ...prev.slice(0, 19)]);

        } catch (error) {
            console.error('Error:', error);
            setOptimizedPrompt('Error generating prompt. Please ensure the backend is running.');
        }
        setLoading(false);
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        try {
            const response = await axios.post('http://localhost:8000/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setInputPrompt(response.data.extracted_text);
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to extract text from file.');
        }
    };

    const copyToClipboard = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            // Could add toast here
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>

                {/* Input Section */}
                <motion.div
                    className="glass-panel"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ padding: '2rem' }}
                >
                    <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Input Prompt</h2>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ marginRight: '1rem', color: 'var(--text-secondary)' }}>Select Model:</label>
                        <select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', outline: 'none' }}>
                            <option value="gemma3:4b">Gemma 3 4B</option>
                            <option value="gpt-oss:120b-cloud">GPT OSS 120B Cloud</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <input type="file" id="file-input" accept=".png,.jpg,.jpeg,.pdf" onChange={handleFileUpload} style={{ display: 'none' }} />
                        <label htmlFor="file-input" style={{ background: 'var(--primary-gradient)', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', color: 'white', cursor: 'pointer', display: 'inline-block' }}>Upload File</label>
                    </div>
                    <textarea
                        value={inputPrompt}
                        onChange={(e) => setInputPrompt(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
                        placeholder="e.g. Write a blog post about coffee..."
                        style={{
                            width: '100%',
                            minHeight: '150px',
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '1rem',
                            color: 'white',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            resize: 'vertical',
                            marginBottom: '1rem'
                        }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <motion.button
                            onClick={handleSubmit}
                            disabled={loading || !inputPrompt.trim()}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                background: 'var(--accent-gradient)',
                                border: 'none',
                                padding: '0.8rem 2rem',
                                borderRadius: 'var(--radius-sm)',
                                color: 'white',
                                fontWeight: 600,
                                cursor: loading ? 'wait' : 'pointer',
                                opacity: loading || !inputPrompt.trim() ? 0.7 : 1
                            }}
                        >
                            {loading ? 'Optimizing...' : 'Optimize Token ✨'}
                        </motion.button>
                    </div>
                </motion.div>

                {/* Output Section */}
                <AnimatePresence>
                    {optimizedPrompt && (
                        <motion.div
                            className="glass-panel"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{ padding: '2rem', border: '1px solid rgba(0,255,128,0.2)' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <h2 style={{ fontSize: '1.5rem', color: '#00F260' }}>Optimized Result</h2>
                                <motion.button
                                    onClick={() => copyToClipboard(optimizedPrompt)}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    style={{
                                        background: 'rgba(255,255,255,0.1)',
                                        border: 'none',
                                        padding: '0.5rem 1rem',
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'white',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Copy 📋
                                </motion.button>
                            </div>
                            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                                {optimizedPrompt}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
};

export default PromptDemo;
