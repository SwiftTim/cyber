import React, { useState } from 'react';
import { BookOpen, ChevronRight, Search } from 'lucide-react';
import { mitreTactics } from '../../data/mitreAttack';
import { SectionHeader } from '../shared/UIComponents';
import { useAppStore } from '../../store';
import type { MitreTactic, MitreTechnique, LearningContent } from '../../types';

const tacticColors: Record<string, string> = {
    TA0043: '#64748B', TA0042: '#475569', TA0001: '#F59E0B',
    TA0002: '#FB923C', TA0003: '#EF4444', TA0004: '#E879F9',
    TA0005: '#A78BFA', TA0006: '#38BDF8', TA0007: '#22D3EE',
    TA0008: '#34D399', TA0009: '#4ADE80', TA0010: '#FCD34D', TA0040: '#F87171',
};

function buildTechniqueLearning(t: MitreTechnique, tacticName: string): LearningContent {
    return {
        id: t.id,
        title: `${t.id}: ${t.name}`,
        definition: t.description,
        explanation: `Tactic: ${tacticName}. Platforms: ${t.platforms.join(', ')}. Data sources monitored: ${t.datasources.join(', ')}.`,
        attackExample: t.examples.join('\n'),
        prevention: t.mitigations,
        references: [
            { label: `MITRE ATT&CK ${t.id}`, url: `https://attack.mitre.org/techniques/${t.id}/` },
        ],
    };
}

const TechniqueCard: React.FC<{
    technique: MitreTechnique;
    tacticName: string;
    color: string;
}> = ({ technique, tacticName, color }) => {
    const { openLearningPanel } = useAppStore();

    return (
        <button
            onClick={() => openLearningPanel(buildTechniqueLearning(technique, tacticName))}
            className="text-left w-full rounded p-3 transition-all mitre-cell"
            style={{
                background: '#263348',
                border: `1px solid #334155`,
            }}
            aria-label={`Technique ${technique.id}: ${technique.name}`}
        >
            <div
                className="text-xs font-700 mb-1 font-mono"
                style={{ color }}
            >
                {technique.id}
            </div>
            <div className="text-xs font-500 text-white mb-1 leading-snug">
                {technique.name}
            </div>
            <div
                className="text-xs leading-relaxed line-clamp-2"
                style={{ color: '#64748B' }}
            >
                {technique.description}
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
                {technique.platforms.slice(0, 2).map((p) => (
                    <span
                        key={p}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: '#1E293B', color: '#64748B', fontSize: '10px' }}
                    >
                        {p}
                    </span>
                ))}
            </div>
        </button>
    );
};

const TacticColumn: React.FC<{
    tactic: MitreTactic;
    isSelected: boolean;
    onClick: () => void;
}> = ({ tactic, isSelected, onClick }) => {
    const color = tacticColors[tactic.id] || '#38BDF8';

    return (
        <div className="flex flex-col min-w-[160px]">
            {/* Header */}
            <button
                onClick={onClick}
                className="rounded p-2.5 mb-2 text-left transition-all"
                style={{
                    background: isSelected ? `${color}20` : '#1E293B',
                    border: `1px solid ${isSelected ? color : '#334155'}`,
                }}
                aria-pressed={isSelected}
                aria-label={`Tactic: ${tactic.name}`}
            >
                <div
                    className="text-xs font-700 mb-0.5 tracking-wider"
                    style={{ color: color, fontSize: '10px' }}
                >
                    {tactic.id}
                </div>
                <div className="text-xs font-600 text-white leading-snug">
                    {tactic.name}
                </div>
                <div className="text-xs mt-1" style={{ color: '#64748B' }}>
                    {tactic.techniques.length} tech.
                </div>
            </button>

            {/* Techniques */}
            <div className="space-y-1.5">
                {tactic.techniques.map((tech) => (
                    <TechniqueCard
                        key={tech.id}
                        technique={tech}
                        tacticName={tactic.name}
                        color={color}
                    />
                ))}
            </div>
        </div>
    );
};

export const MitreExplorerSection: React.FC = () => {
    const [selectedTacticId, setSelectedTacticId] = useState<string | null>(null);
    const [search, setSearch] = useState('');
    const { } = useAppStore();

    const filtered = search
        ? mitreTactics.map((t) => ({
            ...t,
            techniques: t.techniques.filter(
                (tech) =>
                    tech.name.toLowerCase().includes(search.toLowerCase()) ||
                    tech.id.toLowerCase().includes(search.toLowerCase())
            ),
        })).filter((t) => t.techniques.length > 0)
        : mitreTactics;

    const selectedTactic = mitreTactics.find((t) => t.id === selectedTacticId);

    return (
        <section
            id="mitre-explorer"
            className="py-20 px-4 sm:px-6"
            style={{ background: '#0F172A' }}
            aria-labelledby="mitre-title"
        >
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                    <SectionHeader
                        eyebrow="MITRE ATT&CK v15"
                        title="Attack Techniques Explorer"
                        subtitle="Browse the industry-standard knowledge base of adversary tactics and techniques. Click any technique card to open the knowledge panel."
                        className="mb-0"
                    />

                    {/* Search */}
                    <div
                        className="flex items-center gap-2 px-3 py-2 rounded"
                        style={{ background: '#1E293B', border: '1px solid #334155', minWidth: 220 }}
                    >
                        <Search size={14} color="#64748B" />
                        <input
                            type="search"
                            placeholder="Search techniques..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-transparent text-sm flex-1 outline-none"
                            style={{ color: '#F8FAFC' }}
                            aria-label="Search MITRE techniques"
                        />
                    </div>
                </div>

                {/* Detail for selected tactic */}
                {selectedTactic && (
                    <div
                        className="mb-6 rounded-lg p-5"
                        style={{ background: '#1E293B', border: `1px solid ${tacticColors[selectedTactic.id] || '#334155'}40` }}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span
                                        className="text-xs font-700 font-mono"
                                        style={{ color: tacticColors[selectedTactic.id] }}
                                    >
                                        {selectedTactic.id}
                                    </span>
                                    <h3 className="font-700 text-white">{selectedTactic.name}</h3>
                                </div>
                                <p className="text-sm leading-relaxed max-w-3xl" style={{ color: '#94A3B8' }}>
                                    {selectedTactic.description}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedTacticId(null)}
                                className="shrink-0 text-xs px-3 py-1.5 rounded transition-colors"
                                style={{ background: '#263348', color: '#94A3B8' }}
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                )}

                {/* Matrix */}
                <div
                    className="rounded-lg overflow-x-auto"
                    style={{ background: '#1E293B', border: '1px solid #334155' }}
                >
                    <div className="p-4 flex gap-3 min-w-max">
                        {filtered.map((tactic) => (
                            <TacticColumn
                                key={tactic.id}
                                tactic={tactic}
                                isSelected={selectedTacticId === tactic.id}
                                onClick={() =>
                                    setSelectedTacticId(selectedTacticId === tactic.id ? null : tactic.id)
                                }
                            />
                        ))}
                    </div>
                </div>

                {/* Legend */}
                <div
                    className="mt-4 rounded-lg p-4 flex flex-wrap items-center gap-4"
                    style={{ background: '#1E293B', border: '1px solid #334155' }}
                >
                    <BookOpen size={14} color="#38BDF8" />
                    <span className="text-xs" style={{ color: '#94A3B8' }}>
                        Click any <strong style={{ color: '#F8FAFC' }}>technique card</strong> to open the Knowledge Base panel with detection, mitigation, and example details.
                        Based on <strong style={{ color: '#38BDF8' }}>MITRE ATT&CK Enterprise v15</strong> —
                        the globally recognised adversarial tactics and techniques framework.
                    </span>
                    <a
                        href="https://attack.mitre.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs flex items-center gap-1 ml-auto hover:underline"
                        style={{ color: '#38BDF8' }}
                    >
                        Full Matrix <ChevronRight size={12} />
                    </a>
                </div>
            </div>
        </section>
    );
};
