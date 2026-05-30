import React, { useState } from 'react';
import { Globe, DollarSign, Megaphone, UserX, Briefcase, BookOpen } from 'lucide-react';
import { threatActors, actorRelationships } from '../../data/threatActors';
import { SectionHeader, Tag } from '../shared/UIComponents';
import { useAppStore } from '../../store';
import type { ThreatActor, LearningContent } from '../../types';

const actorTypeConfig: Record<ThreatActor['type'], { label: string; color: string; icon: React.FC<any> }> = {
    'nation-state': { label: 'Nation-State', color: '#EF4444', icon: Globe },
    'cybercriminal': { label: 'Cybercriminal', color: '#F59E0B', icon: DollarSign },
    'hacktivist': { label: 'Hacktivist', color: '#38BDF8', icon: Megaphone },
    'insider': { label: 'Insider', color: '#E879F9', icon: UserX },
    'organized-crime': { label: 'Organized Crime', color: '#FB923C', icon: Briefcase },
};

function buildActorLearning(actor: ThreatActor): LearningContent {
    return {
        id: actor.id,
        title: actor.name,
        definition: actor.description,
        explanation: `Type: ${actorTypeConfig[actor.type].label}. Origin: ${actor.origin}. Sophistication: ${actor.sophistication}. Status: ${actor.active ? 'Active' : 'Inactive/Dismantled'}. Aliases: ${actor.aliases.join(', ')}.`,
        attackExample: `Known campaigns: ${actor.campaigns.join('; ')}. Primary targets: ${actor.targets.join(', ')}.`,
        prevention: [
            'Monitor threat intelligence feeds for TTPs attributed to this actor',
            `Focus defensive controls on: ${actor.techniques.slice(0, 3).join(', ')}`,
            'Enable MITRE ATT&CK-aligned detection rules in SIEM',
            'Review CISA advisories for actor-specific mitigations',
        ],
        references: [
            { label: 'MITRE Groups', url: `https://attack.mitre.org/groups/` },
            { label: 'CISA Advisories', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
        ],
    };
}

// Network graph built using SVG (no D3 to keep deps minimal)
const ActorNetwork: React.FC<{
    actors: ThreatActor[];
    selectedId: string | null;
    onSelect: (id: string) => void;
}> = ({ actors, selectedId, onSelect }) => {
    // Position actors in a circular layout
    const cx = 300, cy = 220, radius = 170;
    const positions = actors.map((_, i) => {
        const angle = (i / actors.length) * Math.PI * 2 - Math.PI / 2;
        return {
            x: cx + radius * Math.cos(angle),
            y: cy + radius * Math.sin(angle),
        };
    });

    return (
        <svg viewBox="0 0 600 440" className="w-full h-full" aria-label="Threat actor network graph" role="img">
            {/* Background */}
            <rect width="600" height="440" fill="#1E293B" rx="8" />

            {/* Grid */}
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#263348" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx={cx} cy={cy} r={radius * 0.6} fill="none" stroke="#263348" strokeWidth="0.5" strokeDasharray="4 4" />

            {/* Relationship edges */}
            {actorRelationships.map((rel) => {
                const si = actors.findIndex((a) => a.id === rel.source);
                const ti = actors.findIndex((a) => a.id === rel.target);
                if (si === -1 || ti === -1) return null;
                const sp = positions[si], tp = positions[ti];
                const isHighlighted =
                    selectedId === rel.source || selectedId === rel.target;
                return (
                    <g key={`${rel.source}-${rel.target}`}>
                        <line
                            x1={sp.x} y1={sp.y} x2={tp.x} y2={tp.y}
                            stroke={isHighlighted ? '#38BDF8' : '#334155'}
                            strokeWidth={isHighlighted ? 1.5 : 0.7}
                            strokeDasharray={rel.type === 'shares-tools' ? '4 2' : undefined}
                            opacity={isHighlighted ? 0.9 : 0.4}
                        />
                        {isHighlighted && (
                            <text
                                x={(sp.x + tp.x) / 2}
                                y={(sp.y + tp.y) / 2 - 4}
                                textAnchor="middle"
                                fontSize="7"
                                fill="#64748B"
                                fontFamily="Inter, sans-serif"
                            >
                                {rel.label}
                            </text>
                        )}
                    </g>
                );
            })}

            {/* Actor nodes */}
            {actors.map((actor, i) => {
                const { x, y } = positions[i];
                const config = actorTypeConfig[actor.type];
                const isSelected = selectedId === actor.id;

                return (
                    <g
                        key={actor.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${actor.name} - ${config.label}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => onSelect(actor.id)}
                        onKeyDown={(e) => e.key === 'Enter' && onSelect(actor.id)}
                    >
                        {/* Glow ring */}
                        {(isSelected || actor.active) && (
                            <circle
                                cx={x} cy={y} r={isSelected ? 22 : 18}
                                fill="none"
                                stroke={config.color}
                                strokeWidth={isSelected ? 2 : 0.8}
                                opacity={isSelected ? 0.7 : 0.25}
                            />
                        )}

                        {/* Node */}
                        <circle
                            cx={x} cy={y} r={isSelected ? 16 : 13}
                            fill={isSelected ? config.color : `${config.color}25`}
                            stroke={config.color}
                            strokeWidth={isSelected ? 2 : 1}
                        />

                        {/* Status dot */}
                        {actor.active && (
                            <circle cx={x + 9} cy={y - 9} r={3} fill="#22C55E" />
                        )}

                        {/* Label */}
                        <text
                            x={x}
                            y={y + 26}
                            textAnchor="middle"
                            fontSize="8"
                            fill={isSelected ? '#F8FAFC' : '#94A3B8'}
                            fontWeight={isSelected ? '600' : '400'}
                            fontFamily="Inter, sans-serif"
                        >
                            {actor.name}
                        </text>
                    </g>
                );
            })}

            {/* Center label */}
            <text
                x={cx} y={cy}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9"
                fill="#334155"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
                letterSpacing="1"
            >
                THREAT
            </text>
            <text
                x={cx} y={cy + 12}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9"
                fill="#334155"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
                letterSpacing="1"
            >
                NETWORK
            </text>
        </svg>
    );
};

const ActorCard: React.FC<{ actor: ThreatActor }> = ({ actor }) => {
    const config = actorTypeConfig[actor.type];
    const { openLearningPanel } = useAppStore();
    const IconComp = config.icon;

    return (
        <div className="rounded-lg" style={{ background: '#1E293B', border: '1px solid #334155' }}>
            {/* Header */}
            <div className="p-5" style={{ borderBottom: '1px solid #334155' }}>
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                            style={{ background: `${config.color}15`, border: `1px solid ${config.color}30` }}
                        >
                            <IconComp size={18} color={config.color} strokeWidth={2} />
                        </div>
                        <div>
                            <div className="font-700 text-white">{actor.name}</div>
                            <div className="text-xs" style={{ color: '#64748B' }}>{actor.origin}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {actor.active ? (
                            <span className="text-xs px-2 py-0.5 rounded flex items-center gap-1.5"
                                style={{ background: 'rgba(34,197,94,0.1)', color: '#22C55E', border: '1px solid rgba(34,197,94,0.2)' }}>
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                Active
                            </span>
                        ) : (
                            <span className="text-xs px-2 py-0.5 rounded"
                                style={{ background: '#263348', color: '#64748B' }}>
                                Inactive
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                    <Tag color={config.color}>{config.label}</Tag>
                    <Tag color="#94A3B8">{actor.sophistication}</Tag>
                    {actor.aliases.slice(0, 2).map((a) => (
                        <Tag key={a} color="#64748B">{a}</Tag>
                    ))}
                </div>

                <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                    {actor.description}
                </p>
            </div>

            {/* Details */}
            <div className="p-5 grid sm:grid-cols-2 gap-4">
                <div>
                    <div className="text-xs font-600 uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>
                        Motivations
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {actor.motivation.map((m) => (
                            <span key={m} className="text-xs px-2 py-0.5 rounded"
                                style={{ background: `${config.color}10`, color: config.color, border: `1px solid ${config.color}20` }}>
                                {m}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="text-xs font-600 uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>
                        Primary Targets
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {actor.targets.slice(0, 4).map((t) => (
                            <span key={t} className="text-xs px-2 py-0.5 rounded"
                                style={{ background: '#263348', color: '#94A3B8' }}>
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="sm:col-span-2">
                    <div className="text-xs font-600 uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>
                        Notable Campaigns
                    </div>
                    <ul className="space-y-1">
                        {actor.campaigns.map((c) => (
                            <li key={c} className="text-xs flex gap-2" style={{ color: '#94A3B8' }}>
                                <span style={{ color: config.color }}>▶</span> {c}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="px-5 pb-5">
                <button
                    onClick={() => openLearningPanel(buildActorLearning(actor))}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-500 transition-colors w-full justify-center"
                    style={{ background: 'rgba(56,189,248,0.08)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.15)' }}
                >
                    <BookOpen size={12} /> View Intelligence Profile
                </button>
            </div>
        </div>
    );
};

export const ThreatActorsSection: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>('apt28');
    const [filterType, setFilterType] = useState<string>('all');

    const filtered = filterType === 'all'
        ? threatActors
        : threatActors.filter((a) => a.type === filterType);

    const selected = threatActors.find((a) => a.id === selectedId);

    return (
        <section
            id="threat-actors"
            className="py-20 px-4 sm:px-6"
            style={{ background: '#0F172A' }}
            aria-labelledby="actors-title"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Threat Intelligence"
                    title="Threat Actor Network"
                    subtitle="Profiles of tracked threat actors from nation-states to cybercriminals. Click any node on the network graph to explore actor intelligence, campaigns, and relationships."
                />

                {/* Type filter */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {[{ id: 'all', label: 'All Actors', color: '#94A3B8' },
                    ...Object.entries(actorTypeConfig).map(([id, c]) => ({ id, label: c.label, color: c.color }))
                    ].map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setFilterType(f.id)}
                            className="px-3 py-1.5 rounded text-xs font-500 transition-all"
                            style={{
                                background: filterType === f.id ? `${f.color}20` : '#1E293B',
                                color: filterType === f.id ? f.color : '#64748B',
                                border: `1px solid ${filterType === f.id ? f.color : '#334155'}`,
                            }}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Network graph */}
                    <div
                        className="rounded-lg overflow-hidden"
                        style={{ background: '#1E293B', border: '1px solid #334155', aspectRatio: '4/3' }}
                    >
                        <ActorNetwork
                            actors={filtered}
                            selectedId={selectedId}
                            onSelect={(id) => setSelectedId(selectedId === id ? null : id)}
                        />
                    </div>

                    {/* Actor detail */}
                    <div>
                        {selected ? (
                            <ActorCard actor={selected} />
                        ) : (
                            <div
                                className="rounded-lg h-full flex flex-col items-center justify-center text-center p-8 gap-3 min-h-64"
                                style={{ background: '#1E293B', border: '1px dashed #334155' }}
                            >
                                <Globe size={32} color="#263348" />
                                <p className="text-sm" style={{ color: '#64748B' }}>
                                    Select an actor node on the network graph to view their intelligence profile
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Legend */}
                <div className="mt-6 rounded-lg p-4 flex flex-wrap items-center gap-6"
                    style={{ background: '#1E293B', border: '1px solid #334155' }}>
                    <span className="text-xs font-600 uppercase tracking-wider" style={{ color: '#64748B' }}>Actor Types:</span>
                    {Object.entries(actorTypeConfig).map(([type, config]) => (
                        <div key={type} className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ background: config.color }} />
                            <span className="text-xs" style={{ color: '#94A3B8' }}>{config.label}</span>
                        </div>
                    ))}
                    <div className="flex items-center gap-1.5 ml-auto">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs" style={{ color: '#94A3B8' }}>Active</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
