import React, { useEffect } from 'react';
import { X, BookOpen, Shield, AlertTriangle, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store';

export const LearningPanel: React.FC = () => {
    const { learningPanelOpen, learningContent, closeLearningPanel } = useAppStore();

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeLearningPanel();
        };
        if (learningPanelOpen) window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [learningPanelOpen, closeLearningPanel]);

    return (
        <AnimatePresence>
            {learningPanelOpen && learningContent && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40"
                        style={{ background: 'rgba(0,0,0,0.5)' }}
                        onClick={closeLearningPanel}
                        aria-hidden="true"
                    />

                    {/* Panel */}
                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed right-0 top-0 h-full z-50 overflow-y-auto"
                        style={{
                            width: 'min(520px, 95vw)',
                            background: '#1E293B',
                            borderLeft: '1px solid #334155',
                        }}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Learning: ${learningContent.title}`}
                    >
                        {/* Header */}
                        <div
                            className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
                            style={{ background: '#1E293B', borderBottom: '1px solid #334155' }}
                        >
                            <div className="flex items-center gap-2.5">
                                <BookOpen size={18} color="#38BDF8" strokeWidth={2} />
                                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#38BDF8' }}>
                                    Knowledge Base
                                </span>
                            </div>
                            <button
                                onClick={closeLearningPanel}
                                className="rounded p-1.5 transition-colors hover:bg-white/10"
                                aria-label="Close panel"
                            >
                                <X size={18} color="#94A3B8" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            <h2 className="text-xl font-700 text-white">{learningContent.title}</h2>

                            {/* Definition */}
                            <div>
                                <div className="flex items-center gap-2 mb-2.5">
                                    <div className="w-1 h-4 rounded-full" style={{ background: '#38BDF8' }} />
                                    <span className="text-xs font-600 uppercase tracking-wider" style={{ color: '#94A3B8' }}>
                                        Definition
                                    </span>
                                </div>
                                <p className="text-sm leading-relaxed" style={{ color: '#CBD5E1' }}>
                                    {learningContent.definition}
                                </p>
                            </div>

                            <hr style={{ borderColor: '#334155' }} />

                            {/* Explanation */}
                            <div>
                                <div className="flex items-center gap-2 mb-2.5">
                                    <div className="w-1 h-4 rounded-full" style={{ background: '#22C55E' }} />
                                    <span className="text-xs font-600 uppercase tracking-wider" style={{ color: '#94A3B8' }}>
                                        How it Works
                                    </span>
                                </div>
                                <p className="text-sm leading-relaxed" style={{ color: '#CBD5E1' }}>
                                    {learningContent.explanation}
                                </p>
                            </div>

                            <hr style={{ borderColor: '#334155' }} />

                            {/* Attack Example */}
                            <div>
                                <div className="flex items-center gap-2 mb-2.5">
                                    <AlertTriangle size={14} color="#F59E0B" />
                                    <span className="text-xs font-600 uppercase tracking-wider" style={{ color: '#94A3B8' }}>
                                        Attack Example
                                    </span>
                                </div>
                                <div
                                    className="rounded-lg p-4 text-sm leading-relaxed"
                                    style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', color: '#FCD34D' }}
                                >
                                    {learningContent.attackExample}
                                </div>
                            </div>

                            <hr style={{ borderColor: '#334155' }} />

                            {/* Prevention */}
                            <div>
                                <div className="flex items-center gap-2 mb-2.5">
                                    <Shield size={14} color="#22C55E" />
                                    <span className="text-xs font-600 uppercase tracking-wider" style={{ color: '#94A3B8' }}>
                                        Prevention
                                    </span>
                                </div>
                                <ol className="space-y-2">
                                    {learningContent.prevention.map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm" style={{ color: '#CBD5E1' }}>
                                            <span
                                                className="shrink-0 w-5 h-5 rounded text-xs font-700 flex items-center justify-center mt-0.5"
                                                style={{ background: 'rgba(34,197,94,0.15)', color: '#22C55E' }}
                                            >
                                                {i + 1}
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            {/* References */}
                            {learningContent.references.length > 0 && (
                                <>
                                    <hr style={{ borderColor: '#334155' }} />
                                    <div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <ExternalLink size={14} color="#38BDF8" />
                                            <span className="text-xs font-600 uppercase tracking-wider" style={{ color: '#94A3B8' }}>
                                                References
                                            </span>
                                        </div>
                                        <ul className="space-y-1.5">
                                            {learningContent.references.map((ref, i) => (
                                                <li key={i}>
                                                    <a
                                                        href={ref.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 text-sm hover:underline"
                                                        style={{ color: '#38BDF8' }}
                                                    >
                                                        <ExternalLink size={12} />
                                                        {ref.label}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
};
