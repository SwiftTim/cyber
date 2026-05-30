import React from 'react';
import { ExternalLink, Shield, Globe, FileText, Database } from 'lucide-react';
import { SectionHeader } from '../shared/UIComponents';

const resources = [
    {
        id: 'mitre',
        title: 'MITRE ATT&CK Framework',
        description:
            'The globally adopted knowledge base of adversary tactics, techniques, and procedures (TTPs) used in real-world attacks. Essential resource for threat detection and defense.',
        url: 'https://attack.mitre.org/',
        icon: Shield,
        color: '#EF4444',
        tags: ['Framework', 'Threat Intelligence', 'TTPs'],
    },
    {
        id: 'owasp',
        title: 'OWASP Top 10',
        description:
            'The most critical web application security risks maintained by the Open Worldwide Application Security Project. Foundation for secure development programs.',
        url: 'https://owasp.org/Top10/',
        icon: Globe,
        color: '#38BDF8',
        tags: ['Web Security', 'Development', 'Vulnerabilities'],
    },
    {
        id: 'cisa-kev',
        title: 'CISA Known Exploited Vulnerabilities',
        description:
            'CISA\'s authoritative catalog of vulnerabilities actively exploited by threat actors. Mandatory patching source for US federal agencies; critical for all organizations.',
        url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
        icon: FileText,
        color: '#F59E0B',
        tags: ['Vulnerabilities', 'Patching', 'CISA', 'Government'],
    },
    {
        id: 'nist-csf',
        title: 'NIST Cybersecurity Framework 2.0',
        description:
            'Comprehensive guidance for managing and reducing cybersecurity risk. The universal language for cybersecurity programs across industries and government sectors.',
        url: 'https://www.nist.gov/cyberframework',
        icon: Database,
        color: '#22C55E',
        tags: ['Framework', 'Risk Management', 'Governance'],
    },
    {
        id: 'cisa-advisories',
        title: 'CISA Cybersecurity Advisories',
        description:
            'Timely technical advisories on active threats, vulnerabilities, and attack campaigns. Co-authored with FBI, NSA, and international partners.',
        url: 'https://www.cisa.gov/news-events/cybersecurity-advisories',
        icon: Shield,
        color: '#FB923C',
        tags: ['Advisories', 'Threat Intel', 'Government'],
    },
    {
        id: 'nvd',
        title: 'NIST National Vulnerability Database',
        description:
            'The U.S. government repository of vulnerability management data including CVSS scores, CWE classifications, and configuration enumerations.',
        url: 'https://nvd.nist.gov/',
        icon: Database,
        color: '#A78BFA',
        tags: ['CVE', 'CVSS', 'Vulnerability Database'],
    },
    {
        id: 'mitre-defend',
        title: 'MITRE D3FEND',
        description:
            'The defensive counterpart to ATT&CK. A knowledge graph of cybersecurity countermeasures mapped to adversary TTPs, enabling structured defense design.',
        url: 'https://d3fend.mitre.org/',
        icon: Shield,
        color: '#34D399',
        tags: ['Defense', 'Countermeasures', 'Framework'],
    },
    {
        id: 'verizon-dbir',
        title: 'Verizon Data Breach Investigations Report',
        description:
            'Annual analysis of thousands of real data breaches, identifying root causes, attack patterns, and industry-specific threat trends. The industry benchmark for breach data.',
        url: 'https://www.verizon.com/business/resources/reports/dbir/',
        icon: FileText,
        color: '#F87171',
        tags: ['Research', 'Breach Data', 'Annual Report'],
    },
];

const learningPaths = [
    {
        id: 'analyst',
        title: 'Security Analyst Path',
        description: 'Start with MITRE ATT&CK, then CISA KEV, then Verizon DBIR for contextual threat understanding.',
        color: '#38BDF8',
        steps: ['MITRE ATT&CK', 'CISA KEV', 'Verizon DBIR', 'NIST CSF'],
    },
    {
        id: 'developer',
        title: 'Secure Developer Path',
        description: 'Begin with OWASP Top 10, then NIST guidelines for secure software development practices.',
        color: '#22C55E',
        steps: ['OWASP Top 10', 'NIST SP 800-53', 'OWASP ASVS', 'SLSA Framework'],
    },
    {
        id: 'executive',
        title: 'Executive / GRC Path',
        description: 'Focus on NIST CSF for governance, CISA advisories for threat briefings, and Verizon DBIR for board reporting.',
        color: '#F59E0B',
        steps: ['NIST CSF 2.0', 'CISA Advisories', 'Verizon DBIR', 'ISO 27001'],
    },
];

export const LearningResourcesSection: React.FC = () => {
    return (
        <section
            id="resources"
            className="py-20 px-4 sm:px-6"
            style={{ background: '#0B1120' }}
            aria-labelledby="resources-title"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Learning Resources"
                    title="Cybersecurity Knowledge Base"
                    subtitle="Authoritative resources from MITRE, CISA, NIST, and OWASP. Essential reading for security professionals, developers, and executives building cyber-resilient organizations."
                />

                {/* Resource grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                    {resources.map((res) => {
                        const IconComp = res.icon;
                        return (
                            <a
                                key={res.id}
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg p-4 card-hover flex flex-col gap-3 group"
                                style={{ background: '#1E293B', border: '1px solid #334155', textDecoration: 'none' }}
                                aria-label={`Open ${res.title}`}
                            >
                                <div className="flex items-start justify-between">
                                    <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                                        style={{ background: `${res.color}15`, border: `1px solid ${res.color}25` }}
                                    >
                                        <IconComp size={16} color={res.color} strokeWidth={2} />
                                    </div>
                                    <ExternalLink size={12} color="#64748B" className="group-hover:text-white transition-colors" />
                                </div>

                                <div>
                                    <div className="font-600 text-sm text-white mb-1.5 leading-snug">{res.title}</div>
                                    <p className="text-xs leading-relaxed line-clamp-3" style={{ color: '#64748B' }}>
                                        {res.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-1 mt-auto">
                                    {res.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs px-1.5 py-0.5 rounded"
                                            style={{ background: '#263348', color: '#64748B', fontSize: '10px' }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </a>
                        );
                    })}
                </div>

                {/* Learning paths */}
                <div className="mb-2">
                    <h3 className="text-xs font-600 uppercase tracking-widest mb-6" style={{ color: '#64748B' }}>
                        Recommended Learning Paths
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {learningPaths.map((path) => (
                            <div
                                key={path.id}
                                className="rounded-lg p-5"
                                style={{
                                    background: '#1E293B',
                                    border: `1px solid ${path.color}30`,
                                }}
                            >
                                <div
                                    className="w-1 h-8 rounded-full mb-3"
                                    style={{ background: path.color }}
                                />
                                <h4 className="font-600 text-sm text-white mb-2">{path.title}</h4>
                                <p className="text-xs leading-relaxed mb-4" style={{ color: '#64748B' }}>
                                    {path.description}
                                </p>
                                <div className="flex flex-col gap-1.5">
                                    {path.steps.map((step, i) => (
                                        <div key={step} className="flex items-center gap-2.5 text-xs" style={{ color: '#94A3B8' }}>
                                            <span
                                                className="w-4 h-4 rounded text-xs font-700 flex items-center justify-center shrink-0"
                                                style={{ background: `${path.color}15`, color: path.color }}
                                            >
                                                {i + 1}
                                            </span>
                                            {step}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export const Footer: React.FC = () => (
    <footer
        className="py-10 px-4 sm:px-6"
        style={{ background: '#070D1A', borderTop: '1px solid #1E293B' }}
        role="contentinfo"
    >
        <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                    <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: '#38BDF8' }}>
                            <Shield size={13} color="#0F172A" strokeWidth={2.5} />
                        </div>
                        <span className="text-sm font-700 tracking-wide text-white">
                            CYBER <span style={{ color: '#38BDF8' }}>ATTACK ATLAS</span>
                        </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
                        An interactive cybersecurity intelligence platform for security professionals, students, and organizations. Educational use only.
                    </p>
                </div>

                <div>
                    <h3 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        Data Sources
                    </h3>
                    <ul className="space-y-1.5">
                        {['MITRE ATT&CK Enterprise v15', 'OWASP Top 10 2021', 'NIST CSF 2.0', 'CISA KEV Catalog', 'NVD/CVE Database', 'Verizon DBIR 2024'].map((s) => (
                            <li key={s} className="text-xs flex gap-2" style={{ color: '#475569' }}>
                                <span style={{ color: '#334155' }}>▶</span> {s}
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                        Sections
                    </h3>
                    <ul className="space-y-1.5">
                        {[
                            ['threat-landscape', 'Global Threat Landscape'],
                            ['attack-categories', 'Attack Categories'],
                            ['mitre-explorer', 'MITRE ATT&CK Explorer'],
                            ['attack-chain', 'Kill Chain Visualization'],
                            ['threat-actors', 'Threat Actor Network'],
                            ['vulnerabilities', 'Vulnerability Atlas'],
                            ['defense', 'Defense Center'],
                        ].map(([id, label]) => (
                            <li key={id}>
                                <button
                                    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                                    className="text-xs hover:underline"
                                    style={{ color: '#475569' }}
                                >
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-between gap-4" style={{ borderTop: '1px solid #1E293B' }}>
                <p className="text-xs" style={{ color: '#334155' }}>
                    © 2025 Cyber Attack Atlas. For educational and research purposes only. Not affiliated with MITRE, CISA, or NIST.
                </p>
                <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#22C55E' }} />
                    <span className="text-xs" style={{ color: '#334155' }}>Live threat data simulation</span>
                </div>
            </div>
        </div>
    </footer>
);
