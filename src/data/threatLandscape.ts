import type { ThreatStat, ThreatRegion } from '../types';

export const threatStats: ThreatStat[] = [
    {
        id: 'attacks',
        label: 'Cyber Attacks / Day',
        value: '2,200',
        delta: '+18% YoY',
        trend: 'up',
        icon: 'Zap',
    },
    {
        id: 'actors',
        label: 'Tracked Threat Actors',
        value: '900+',
        delta: '+67 this quarter',
        trend: 'up',
        icon: 'Users',
    },
    {
        id: 'vulnerabilities',
        label: 'Known Vulnerabilities',
        value: '237,400',
        delta: 'NVD 2024 total',
        trend: 'up',
        icon: 'AlertTriangle',
    },
    {
        id: 'techniques',
        label: 'MITRE Techniques',
        value: '650+',
        delta: 'ATT&CK v15',
        trend: 'stable',
        icon: 'Grid3x3',
    },
];

export const threatRegions: ThreatRegion[] = [
    {
        id: 'north-america',
        name: 'North America',
        threatLevel: 'critical',
        attackCount: 487000,
        primaryThreats: ['Ransomware', 'Business Email Compromise', 'Supply Chain'],
        topActors: ['FIN7', 'Lazarus Group', 'Scattered Spider'],
        trendPct: 22,
        coordinates: { lat: 40.7, lng: -100.5 },
        description:
            'Highest value target globally due to critical infrastructure density. Financial sector and healthcare face disproportionate ransomware exposure. FBI IC3 recorded $12.5B in losses in 2023.',
    },
    {
        id: 'europe',
        name: 'Europe',
        threatLevel: 'high',
        attackCount: 312000,
        primaryThreats: ['APT Campaigns', 'Critical Infrastructure', 'Espionage'],
        topActors: ['Sandworm', 'APT28', 'Turla'],
        trendPct: 34,
        coordinates: { lat: 50.1, lng: 10.4 },
        description:
            'Ukraine conflict has dramatically increased state-sponsored attacks. ENISA reports 50% increase in destructive attacks. Energy and government sectors are primary targets.',
    },
    {
        id: 'asia',
        name: 'Asia Pacific',
        threatLevel: 'critical',
        attackCount: 523000,
        primaryThreats: ['Espionage', 'Intellectual Property Theft', 'DDoS'],
        topActors: ['APT41', 'Volt Typhoon', 'Kimsuky'],
        trendPct: 29,
        coordinates: { lat: 25.0, lng: 105.0 },
        description:
            'Highest volume attack source and target. China-nexus actors dominate espionage operations. Taiwan Strait tensions correlate with spikes in cyber activity.',
    },
    {
        id: 'south-america',
        name: 'South America',
        threatLevel: 'medium',
        attackCount: 98000,
        primaryThreats: ['Banking Trojans', 'Phishing', 'Credential Theft'],
        topActors: ['Blind Eagle', 'Machete'],
        trendPct: 15,
        coordinates: { lat: -15.0, lng: -55.0 },
        description:
            'Financial fraud dominates. Brazil is the #1 target in the region. LATAM banking trojans such as Grandoreiro active across multiple countries.',
    },
    {
        id: 'africa',
        name: 'Africa',
        threatLevel: 'medium',
        attackCount: 74000,
        primaryThreats: ['BEC Fraud', 'Mobile Malware', 'SIM Swapping'],
        topActors: ['SilverTerrier', 'OPERA1ER'],
        trendPct: 41,
        coordinates: { lat: 5.0, lng: 22.0 },
        description:
            'Fastest growing attack surface due to mobile banking expansion. Business email compromise originating from Nigeria remains a primary threat vector.',
    },
    {
        id: 'oceania',
        name: 'Oceania',
        threatLevel: 'high',
        attackCount: 43000,
        primaryThreats: ['Health Sector Attacks', 'Ransomware', 'Espionage'],
        topActors: ['APT40', 'UNC2630'],
        trendPct: 19,
        coordinates: { lat: -25.0, lng: 135.0 },
        description:
            'Australia faces persistent state-sponsored espionage from China-nexus actors. ASD reported a 23% increase in cybercrime reports in 2023.',
    },
];
