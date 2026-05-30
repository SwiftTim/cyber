import React, { useState } from 'react';
import { Users, GitMerge, Cpu, Eye, Siren, RefreshCw, ChevronRight } from 'lucide-react';
import { defenseLayers, nistFunctions } from '../../data/defense';
import { SectionHeader } from '../shared/UIComponents';
import { useAppStore } from '../../store';
import type { DefenseLayer, LearningContent } from '../../types';

const layerIconMap: Record<string, React.FC<any>> = {
    Users, GitMerge, Cpu, Eye, Siren, RefreshCw,
};

function buildDefenseLearning(layer: DefenseLayer): LearningContent {
    return {
        id: layer.id,
        title: `Defense Layer: ${layer.name}`,
        definition: layer.description,
        explanation: `NIST CSF Function: ${layer.nistFunction}. Frameworks: ${layer.frameworks.join(', ')}.`,
        attackExample: `Without this layer: ${layer.name.toLowerCase()} failures contribute to 40-60% of breach escalation scenarios according to NIST and Verizon DBIR.`,
        prevention: layer.controls,
        references: [
            { label: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
            { label: 'CIS Controls v8', url: 'https://www.cisecurity.org/controls' },
        ],
    };
}

const DefenseLayerRow: React.FC<{
    layer: DefenseLayer;
    index: number;
    isSelected: boolean;
    onClick: () => void;
}> = ({ layer, index, isSelected, onClick }) => {
    const { openLearningPanel } = useAppStore();
    const IconComp = layerIconMap[layer.icon] || Users;
    const totalLayers = defenseLayers.length;
    const opacity = 1 - (index / totalLayers) * 0.3;

    return (
        <div
            className="defense-layer rounded-lg overflow-hidden transition-all"
            style={{
                background: isSelected ? `${layer.color}0D` : '#1E293B',
                border: `1px solid ${isSelected ? layer.color : '#334155'}`,
                opacity,
            }}
        >
            {/* Header row */}
            <button
                onClick={onClick}
                className="w-full text-left flex items-center gap-4 p-4"
                aria-expanded={isSelected}
            >
                {/* Layer number */}
                <div
                    className="w-8 h-8 rounded flex items-center justify-center text-xs font-700 shrink-0"
                    style={{ background: `${layer.color}15`, color: layer.color }}
                >
                    {index + 1}
                </div>

                {/* Icon */}
                <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${layer.color}15`, border: `1px solid ${layer.color}25` }}
                >
                    <IconComp size={16} color={layer.color} strokeWidth={2} />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="font-600 text-white text-sm">{layer.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#64748B' }}>
                        NIST CSF: {layer.nistFunction}
                    </div>
                </div>

                {/* Control count */}
                <div className="text-xs px-2 py-1 rounded shrink-0"
                    style={{ background: `${layer.color}10`, color: layer.color }}>
                    {layer.controls.length} controls
                </div>

                <ChevronRight
                    size={14}
                    color="#64748B"
                    style={{ transform: isSelected ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}
                />
            </button>

            {/* Expanded */}
            {isSelected && (
                <div className="px-4 pb-5" style={{ borderTop: '1px solid #334155' }}>
                    <p className="text-sm leading-relaxed my-4" style={{ color: '#94A3B8' }}>
                        {layer.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        <div>
                            <div className="text-xs font-600 uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>
                                Key Controls
                            </div>
                            <ul className="space-y-1.5">
                                {layer.controls.map((ctrl, i) => (
                                    <li key={i} className="text-xs flex gap-2" style={{ color: '#94A3B8' }}>
                                        <span style={{ color: layer.color }}>✓</span> {ctrl}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <div className="text-xs font-600 uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>
                                Frameworks
                            </div>
                            <ul className="space-y-1.5">
                                {layer.frameworks.map((fw) => (
                                    <li key={fw} className="text-xs flex gap-2" style={{ color: '#94A3B8' }}>
                                        <span style={{ color: '#38BDF8' }}>▶</span> {fw}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <button
                        onClick={() => openLearningPanel(buildDefenseLearning(layer))}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-500"
                        style={{ background: 'rgba(56,189,248,0.08)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.15)' }}
                    >
                        View Full Guidance
                    </button>
                </div>
            )}
        </div>
    );
};

export const DefenseCenterSection: React.FC = () => {
    const [selectedLayer, setSelectedLayer] = useState<string | null>('people');

    return (
        <section
            id="defense"
            className="py-20 px-4 sm:px-6"
            style={{ background: '#0F172A' }}
            aria-labelledby="defense-title"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Defense & Mitigation Center"
                    title="Layered Defense Architecture"
                    subtitle="The NIST Cybersecurity Framework and defense-in-depth model provide a structured approach to building resilient security programs. Each layer is essential and interdependent."
                />

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Layers */}
                    <div className="lg:col-span-2 space-y-3">
                        {defenseLayers.map((layer, i) => (
                            <DefenseLayerRow
                                key={layer.id}
                                layer={layer}
                                index={i}
                                isSelected={selectedLayer === layer.id}
                                onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
                            />
                        ))}
                    </div>

                    {/* NIST Wheel */}
                    <div className="space-y-4">
                        <div className="rounded-lg p-5" style={{ background: '#1E293B', border: '1px solid #334155' }}>
                            <h3 className="text-xs font-600 uppercase tracking-wider mb-4" style={{ color: '#64748B' }}>
                                NIST CSF Functions
                            </h3>

                            {/* Visual wheel */}
                            <div className="flex items-center justify-center mb-5">
                                <svg viewBox="0 0 200 200" className="w-48 h-48" aria-label="NIST CSF Functions wheel">
                                    {nistFunctions.map((fn, i) => {
                                        const angle = (i / nistFunctions.length) * Math.PI * 2 - Math.PI / 2;
                                        const r = 70;
                                        const x = 100 + r * Math.cos(angle);
                                        const y = 100 + r * Math.sin(angle);
                                        return (
                                            <g key={fn.id}>
                                                <circle cx={x} cy={y} r={22} fill={`${fn.color}20`} stroke={fn.color} strokeWidth="1.5" />
                                                <text x={x} y={y} textAnchor="middle" dominantBaseline="middle"
                                                    fontSize="8" fill={fn.color} fontWeight="700" fontFamily="Inter, sans-serif">
                                                    {fn.name.slice(0, 2).toUpperCase()}
                                                </text>
                                                <line x1="100" y1="100" x2={x} y2={y}
                                                    stroke={fn.color} strokeWidth="0.5" opacity="0.3" />
                                            </g>
                                        );
                                    })}
                                    <circle cx="100" cy="100" r="25" fill="#1E293B" stroke="#334155" strokeWidth="1" />
                                    <text x="100" y="98" textAnchor="middle" fontSize="7" fill="#94A3B8" fontFamily="Inter">NIST</text>
                                    <text x="100" y="107" textAnchor="middle" fontSize="7" fill="#94A3B8" fontFamily="Inter">CSF</text>
                                </svg>
                            </div>

                            <ul className="space-y-2.5">
                                {nistFunctions.map((fn) => (
                                    <li key={fn.id} className="flex gap-3">
                                        <div
                                            className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                                            style={{ background: fn.color }}
                                        />
                                        <div>
                                            <div className="text-xs font-600 text-white">{fn.name}</div>
                                            <div className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
                                                {fn.description}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div
                            className="rounded-lg p-4"
                            style={{ background: 'rgba(56,189,248,0.05)', border: '1px solid rgba(56,189,248,0.15)' }}
                        >
                            <p className="text-xs leading-relaxed" style={{ color: '#94A3B8' }}>
                                Defense-in-depth requires all six layers operating together. A weakness in any single layer is mitigated by redundant controls at adjacent layers.
                            </p>
                            <a
                                href="https://www.nist.gov/cyberframework"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs mt-2 flex items-center gap-1 hover:underline"
                                style={{ color: '#38BDF8' }}
                            >
                                NIST Cybersecurity Framework <ChevronRight size={10} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
