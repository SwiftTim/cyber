import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, ChevronRight } from 'lucide-react';

const NAV_ITEMS = [
    { id: 'threat-landscape', label: 'Threat Map' },
    { id: 'attack-categories', label: 'Attacks' },
    { id: 'mitre-explorer', label: 'MITRE' },
    { id: 'attack-chain', label: 'Kill Chain' },
    { id: 'threat-actors', label: 'Actors' },
    { id: 'vulnerabilities', label: 'Vulns' },
    { id: 'defense', label: 'Defense' },
    { id: 'resources', label: 'Resources' },
];

export const Navigation: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeId, setActiveId] = useState('hero');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveId(entry.target.id);
                });
            },
            { rootMargin: '-50% 0% -50% 0%' }
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };

    return (
        <header
            className="fixed top-0 left-0 right-0 z-30 transition-all duration-300"
            style={{
                background: scrolled ? 'rgba(15,23,42,0.97)' : 'transparent',
                borderBottom: scrolled ? '1px solid #1E293B' : '1px solid transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
            }}
            role="banner"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
                {/* Logo */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="flex items-center gap-2.5 group"
                    aria-label="Scroll to top"
                >
                    <div
                        className="w-7 h-7 rounded flex items-center justify-center"
                        style={{ background: '#38BDF8' }}
                    >
                        <Shield size={15} color="#0F172A" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm font-700 tracking-wide text-white">
                        CYBER <span style={{ color: '#38BDF8' }}>ATLAS</span>
                    </span>
                </button>

                {/* Desktop nav */}
                <nav aria-label="Main navigation" className="hidden md:flex items-center gap-0.5">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollTo(item.id)}
                            className="px-3 py-1.5 rounded text-xs font-500 transition-colors"
                            style={{
                                color: activeId === item.id ? '#38BDF8' : '#94A3B8',
                                background: activeId === item.id ? 'rgba(56,189,248,0.1)' : 'transparent',
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* CTA + mobile toggle */}
                <div className="flex items-center gap-3">
                    <a
                        href="#resources"
                        onClick={(e) => { e.preventDefault(); scrollTo('resources'); }}
                        className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-600 transition-colors"
                        style={{ background: '#38BDF8', color: '#0F172A' }}
                    >
                        Learn More <ChevronRight size={12} />
                    </a>
                    <button
                        className="md:hidden p-2 rounded"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X size={18} color="#94A3B8" /> : <Menu size={18} color="#94A3B8" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div
                    className="md:hidden px-4 pb-4"
                    style={{ background: 'rgba(15,23,42,0.98)', borderBottom: '1px solid #1E293B' }}
                >
                    <nav aria-label="Mobile navigation" className="flex flex-col gap-1 pt-2">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollTo(item.id)}
                                className="text-left px-3 py-2.5 rounded text-sm font-500 transition-colors"
                                style={{
                                    color: activeId === item.id ? '#38BDF8' : '#94A3B8',
                                    background: activeId === item.id ? 'rgba(56,189,248,0.08)' : 'transparent',
                                }}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};
