import React, { useEffect, useRef, useState } from 'react';
import { Shield, TrendingUp, Users, AlertTriangle, Grid3X3 } from 'lucide-react';
import { threatStats } from '../../data/threatLandscape';

// Animated counter hook
function useCounter(target: number, duration = 2000, delay = 0) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const timer = setTimeout(() => {
            const start = Date.now();
            const tick = () => {
                const elapsed = Date.now() - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                setCount(Math.floor(eased * target));
                if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, delay);
        return () => clearTimeout(timer);
    }, [target, duration, delay]);
    return count;
}

// Animated SVG connection lines on hero
const HeroCanvas: React.FC = () => {
    const canvasRef = useRef<SVGSVGElement>(null);

    const points = [
        { x: 10, y: 20 }, { x: 85, y: 15 }, { x: 45, y: 70 },
        { x: 70, y: 55 }, { x: 20, y: 75 }, { x: 55, y: 35 },
        { x: 90, y: 70 }, { x: 35, y: 50 }, { x: 60, y: 85 }, { x: 80, y: 40 },
    ];

    const connections = [
        [0, 2], [1, 3], [2, 4], [3, 5], [5, 7], [7, 2], [3, 9], [6, 9], [4, 8], [1, 5],
    ];

    return (
        <svg
            ref={canvasRef}
            className="absolute inset-0 w-full h-full opacity-20"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 100 100"
            aria-hidden="true"
        >
            <defs>
                <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width="100" height="100" fill="url(#hero-glow)" />

            {connections.map(([a, b], i) => (
                <line
                    key={i}
                    x1={`${points[a].x}%`} y1={`${points[a].y}%`}
                    x2={`${points[b].x}%`} y2={`${points[b].y}%`}
                    stroke="#38BDF8"
                    strokeWidth="0.2"
                    strokeDasharray="1 0.5"
                    className="dash-animated"
                    style={{ animationDelay: `${i * 0.15}s` }}
                />
            ))}

            {points.map((p, i) => (
                <circle
                    key={i}
                    cx={`${p.x}%`}
                    cy={`${p.y}%`}
                    r="0.6"
                    fill="#38BDF8"
                    className="pulse-dot"
                    style={{ animationDelay: `${i * 0.25}s` }}
                />
            ))}
        </svg>
    );
};

const iconMap: Record<string, React.FC<{ size: number; color: string }>> = {
    Zap: (props) => <TrendingUp {...props} />,
    Users: (props) => <Users {...props} />,
    AlertTriangle: (props) => <AlertTriangle {...props} />,
    Grid3x3: (props) => <Grid3X3 {...props} />,
};

const StatCard: React.FC<{ stat: typeof threatStats[0]; delay: number }> = ({ stat, delay }) => {
    const Icon = iconMap[stat.icon] || Shield;
    const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));
    const suffix = stat.value.replace(/[0-9,]/g, '');
    const count = useCounter(numericValue, 2000, delay);

    return (
        <div
            className="rounded-lg p-4 flex items-start gap-3"
            style={{
                background: 'rgba(30,41,59,0.85)',
                border: '1px solid #334155',
                backdropFilter: 'blur(8px)',
            }}
        >
            <div
                className="w-9 h-9 rounded flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.2)' }}
            >
                <Icon size={16} color="#38BDF8" />
            </div>
            <div>
                <div className="text-xl font-700 text-white leading-none mb-0.5">
                    {count.toLocaleString()}{suffix}
                </div>
                <div className="text-xs font-500 mb-1" style={{ color: '#94A3B8' }}>
                    {stat.label}
                </div>
                <div
                    className="text-xs"
                    style={{ color: stat.trend === 'up' ? '#F59E0B' : '#22C55E' }}
                >
                    {stat.trend === 'up' ? '↑' : '→'} {stat.delta}
                </div>
            </div>
        </div>
    );
};

export const HeroSection: React.FC = () => {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-14"
            aria-labelledby="hero-title"
        >
            {/* Background */}
            <div className="absolute inset-0" style={{ background: '#0F172A' }}>
                <HeroCanvas />
                {/* Subtle grid */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
                {/* Label */}
                <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 text-xs font-600 tracking-widest uppercase"
                    style={{
                        background: 'rgba(56,189,248,0.1)',
                        border: '1px solid rgba(56,189,248,0.25)',
                        color: '#38BDF8',
                    }}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    Cybersecurity Intelligence Platform
                </div>

                {/* Title */}
                <h1
                    id="hero-title"
                    className="text-5xl sm:text-6xl md:text-7xl font-700 tracking-tight text-white mb-6 leading-none"
                >
                    CYBER
                    <br />
                    <span style={{ color: '#38BDF8' }}>ATTACK</span>
                    <br />
                    ATLAS
                </h1>

                {/* Subtitle */}
                <p
                    className="text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-300"
                    style={{ color: '#94A3B8' }}
                >
                    Interactive Intelligence Platform for Understanding Modern Cyber Threats, Attack Techniques,
                    and Defensive Strategies
                </p>

                {/* Actions */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    <button
                        onClick={() => document.getElementById('threat-landscape')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-6 py-2.5 rounded font-600 text-sm transition-all hover:opacity-90"
                        style={{ background: '#38BDF8', color: '#0F172A' }}
                    >
                        Explore Atlas
                    </button>
                    <button
                        onClick={() => document.getElementById('mitre-explorer')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-6 py-2.5 rounded font-500 text-sm transition-all"
                        style={{
                            background: 'transparent',
                            color: '#94A3B8',
                            border: '1px solid #334155',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#38BDF8';
                            e.currentTarget.style.color = '#F8FAFC';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#334155';
                            e.currentTarget.style.color = '#94A3B8';
                        }}
                    >
                        MITRE ATT&CK Explorer
                    </button>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                    {threatStats.map((stat, i) => (
                        <StatCard key={stat.id} stat={stat} delay={400 + i * 150} />
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <span className="text-xs" style={{ color: '#475569' }}>Scroll to explore</span>
                <div
                    className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
                    style={{ border: '1px solid #334155' }}
                >
                    <div
                        className="w-1 h-2 rounded-full"
                        style={{
                            background: '#38BDF8',
                            animation: 'bounce 2s ease-in-out infinite',
                        }}
                    />
                </div>
            </div>
        </section>
    );
};
