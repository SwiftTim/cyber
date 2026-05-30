import React, { useState } from 'react';
import {
    Mail, Lock, Waves, GitBranch, Key, UserX, Bug, Target,
    ChevronRight, ChevronDown, Shield, AlertTriangle, BookOpen
} from 'lucide-react';
import { attackCategories } from '../../data/attackCategories';
import { SectionHeader } from '../shared/UIComponents';
import { useAppStore } from '../../store';
import type { AttackCategoryData, LearningContent } from '../../types';

const iconMap: Record<string, React.FC<{ size: number; color?: string; strokeWidth?: number }>> = {
    Mail, Lock, Waves, GitBranch, Key, UserX, Bug, Target,
};

function buildLearningContent(cat: AttackCategoryData): LearningContent {
    return {
        id: cat.id,
        title: cat.name,
        definition: cat.definition,
        explanation: cat.process.join(' → '),
        attackExample: cat.examples.map((e) => `${e.name} (${e.year}): ${e.description}`).join('\n\n'),
        prevention: cat.defensiveMeasures,
        references: [
            { label: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
            { label: 'CISA Advisories', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
        ],
    };
}

const CategoryCard: React.FC<{
    cat: AttackCategoryData;
    isSelected: boolean;
    onClick: () => void;
}> = ({ cat, isSelected, onClick }) => {
    const Icon = iconMap[cat.icon] || Shield;

    return (
        <button
            onClick={onClick}
            className="text-left w-full rounded-lg p-4 transition-all card-hover"
            style={{
                background: isSelected ? 'rgba(56,189,248,0.08)' : '#1E293B',
                border: `1px solid ${isSelected ? cat.color : '#334155'}`,
                boxShadow: isSelected ? `0 0 0 1px ${cat.color}30` : 'none',
            }}
            aria-expanded={isSelected}
            aria-label={`Attack category: ${cat.name}`}
        >
            <div className="flex items-center gap-3 mb-2">
                <div
                    className="w-9 h-9 rounded flex items-center justify-center shrink-0"
                    style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}
                >
                    <Icon size={16} color={cat.color} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="font-600 text-sm text-white truncate">{cat.name}</div>
                    <div className="text-xs" style={{ color: '#64748B' }}>CVSS {cat.cvssRange}</div>
                </div>
                {isSelected ? (
                    <ChevronDown size={14} color="#94A3B8" />
                ) : (
                    <ChevronRight size={14} color="#64748B" />
                )}
            </div>
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: '#94A3B8' }}>
                {cat.definition}
            </p>
        </button>
    );
};

const CategoryDetail: React.FC<{ cat: AttackCategoryData }> = ({ cat }) => {
    const { openLearningPanel } = useAppStore();
    const Icon = iconMap[cat.icon] || Shield;

    return (
        <div className="rounded-lg" style={{ background: '#1E293B', border: '1px solid #334155' }}>
            {/* Header */}
            <div
                className="flex items-center gap-4 p-5"
                style={{ borderBottom: '1px solid #334155' }}
            >
                <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}
                >
                    <Icon size={22} color={cat.color} strokeWidth={2} />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-700 text-white mb-0.5">{cat.name}</h3>
                    <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: '#64748B' }}>CVSS {cat.cvssRange}</span>
                        <span style={{ color: '#334155' }}>·</span>
                        <span className="text-xs" style={{ color: '#64748B' }}>
                            {cat.mitreTactics.length} MITRE tactic{cat.mitreTactics.length !== 1 ? 's' : ''}
                        </span>
                    </div>
                </div>
                <button
                    onClick={() => openLearningPanel(buildLearningContent(cat))}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-500 transition-colors"
                    style={{ background: 'rgba(56,189,248,0.1)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.2)' }}
                    aria-label={`Learn more about ${cat.name}`}
                >
                    <BookOpen size={12} />
                    Learn More
                </button>
            </div>

            <div className="p-5 grid md:grid-cols-2 gap-6">
                {/* Definition */}
                <div>
                    <h4 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        Definition
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                        {cat.definition}
                    </p>
                </div>

                {/* Attack Process */}
                <div>
                    <h4 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        Attack Process
                    </h4>
                    <ol className="space-y-2">
                        {cat.process.map((step, i) => (
                            <li key={i} className="flex gap-2.5 text-xs" style={{ color: '#94A3B8' }}>
                                <span
                                    className="shrink-0 w-4 h-4 rounded text-xs font-700 flex items-center justify-center mt-0.5"
                                    style={{ background: `${cat.color}15`, color: cat.color }}
                                >
                                    {i + 1}
                                </span>
                                {step}
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Impact */}
                <div>
                    <h4 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        <AlertTriangle size={11} className="inline mr-1.5" style={{ color: '#F59E0B' }} />
                        Impact
                    </h4>
                    <ul className="space-y-1.5">
                        {cat.impact.map((item, i) => (
                            <li key={i} className="flex gap-2 text-xs" style={{ color: '#94A3B8' }}>
                                <span style={{ color: '#EF4444' }}>•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Defenses */}
                <div>
                    <h4 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        <Shield size={11} className="inline mr-1.5" style={{ color: '#22C55E' }} />
                        Defensive Measures
                    </h4>
                    <ul className="space-y-1.5">
                        {cat.defensiveMeasures.map((def, i) => (
                            <li key={i} className="flex gap-2 text-xs" style={{ color: '#94A3B8' }}>
                                <span style={{ color: '#22C55E' }}>✓</span>
                                {def}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Notable Examples */}
                <div className="md:col-span-2">
                    <h4 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        Notable Incidents
                    </h4>
                    <div className="grid sm:grid-cols-3 gap-3">
                        {cat.examples.map((ex) => (
                            <div
                                key={ex.name}
                                className="rounded p-3"
                                style={{ background: '#263348', border: '1px solid #334155' }}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-600 text-white">{ex.name}</span>
                                    <span
                                        className="text-xs px-1.5 py-0.5 rounded"
                                        style={{ background: '#1E293B', color: '#64748B' }}
                                    >
                                        {ex.year}
                                    </span>
                                </div>
                                <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
                                    {ex.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AttackCategoriesSection: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>('phishing');

    const selectedCat = attackCategories.find((c) => c.id === selectedId);

    return (
        <section
            id="attack-categories"
            className="py-20 px-4 sm:px-6"
            style={{ background: '#0B1120' }}
            aria-labelledby="attacks-title"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Attack Categories"
                    title="Cyber Attack Taxonomy"
                    subtitle="Eight primary categories of modern cyber attacks, classified by technique, impact, and defensive posture. Click any category to explore detailed intelligence."
                />

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Category list */}
                    <div className="space-y-2">
                        {attackCategories.map((cat) => (
                            <CategoryCard
                                key={cat.id}
                                cat={cat}
                                isSelected={selectedId === cat.id}
                                onClick={() => setSelectedId(selectedId === cat.id ? null : cat.id)}
                            />
                        ))}
                    </div>

                    {/* Detail panel */}
                    <div className="lg:col-span-2">
                        {selectedCat ? (
                            <CategoryDetail cat={selectedCat} />
                        ) : (
                            <div
                                className="rounded-lg h-full flex flex-col items-center justify-center text-center p-8 gap-4"
                                style={{ background: '#1E293B', border: '1px dashed #334155', minHeight: 300 }}
                            >
                                <Shield size={36} color="#263348" />
                                <p className="text-sm" style={{ color: '#64748B' }}>
                                    Select an attack category to view detailed intelligence
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
