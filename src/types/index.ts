// ============================================================
// Core Types
// ============================================================

export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type ThreatActorType = 'nation-state' | 'cybercriminal' | 'hacktivist' | 'insider' | 'organized-crime';
export type AttackCategory =
    | 'phishing' | 'ransomware' | 'ddos' | 'supply-chain'
    | 'credential-theft' | 'insider-threat' | 'malware' | 'apt';

// ============================================================
// Threat Statistics
// ============================================================
export interface ThreatStat {
    id: string;
    label: string;
    value: string;
    delta: string;
    trend: 'up' | 'down' | 'stable';
    icon: string;
}

// ============================================================
// Global Threat Map
// ============================================================
export interface ThreatRegion {
    id: string;
    name: string;
    threatLevel: Severity;
    attackCount: number;
    primaryThreats: string[];
    topActors: string[];
    trendPct: number;
    coordinates: { lat: number; lng: number };
    description: string;
}

// ============================================================
// Attack Categories
// ============================================================
export interface AttackCategoryData {
    id: AttackCategory;
    name: string;
    icon: string;
    color: string;
    definition: string;
    process: string[];
    impact: string[];
    examples: { name: string; year: number; description: string }[];
    defensiveMeasures: string[];
    mitreTactics: string[];
    cvssRange: string;
}

// ============================================================
// MITRE ATT&CK
// ============================================================
export interface MitreTechnique {
    id: string;         // e.g. T1566
    name: string;
    description: string;
    platforms: string[];
    datasources: string[];
    mitigations: string[];
    detection: string;
    examples: string[];
    subTechniques?: string[];
}

export interface MitreTactic {
    id: string;         // e.g. TA0001
    shortId: string;    // e.g. TA0001
    name: string;
    description: string;
    techniques: MitreTechnique[];
}

// ============================================================
// Attack Chain
// ============================================================
export interface AttackChainStage {
    id: string;
    stage: string;
    description: string;
    tools: string[];
    indicators: string[];
    mitreRef: string[];
    color: string;
    position: { x: number; y: number };
}

// ============================================================
// Threat Actors
// ============================================================
export interface ThreatActor {
    id: string;
    name: string;
    aliases: string[];
    type: ThreatActorType;
    origin: string;
    motivation: string[];
    targets: string[];
    techniques: string[];
    campaigns: string[];
    sophistication: 'advanced' | 'intermediate' | 'basic';
    active: boolean;
    description: string;
}

export interface ActorRelationship {
    source: string;
    target: string;
    type: 'shares-tools' | 'targets-same' | 'affiliated' | 'attributed-to';
    label: string;
}

// ============================================================
// Vulnerabilities
// ============================================================
export interface Vulnerability {
    id: string;       // e.g. CVE-2023-XXXX or OWASP-A01
    name: string;
    category: string;
    severity: Severity;
    cvssScore: number;
    description: string;
    impact: string[];
    affectedSystems: string[];
    mitigations: string[];
    references: { label: string; url: string }[];
    exploitInWild: boolean;
    patchAvailable: boolean;
}

export interface VulnerabilityCategory {
    id: string;
    name: string;
    icon: string;
    color: string;
    vulnerabilities: Vulnerability[];
}

// ============================================================
// Defense
// ============================================================
export interface DefenseLayer {
    id: string;
    name: string;
    icon: string;
    color: string;
    description: string;
    controls: string[];
    frameworks: string[];
    nistFunction: string;
}

// ============================================================
// Learning Panel
// ============================================================
export interface LearningContent {
    id: string;
    title: string;
    definition: string;
    explanation: string;
    attackExample: string;
    prevention: string[];
    references: { label: string; url: string }[];
    relatedTopics?: string[];
}

// ============================================================
// Store
// ============================================================
export interface AppState {
    activeSection: string;
    selectedTactic: string | null;
    selectedAttackCategory: string | null;
    selectedVulnerabilityCategory: string | null;
    selectedThreatActor: string | null;
    selectedChainStage: string | null;
    learningPanelOpen: boolean;
    learningContent: LearningContent | null;
    sidebarOpen: boolean;
    setActiveSection: (section: string) => void;
    setSelectedTactic: (id: string | null) => void;
    setSelectedAttackCategory: (id: string | null) => void;
    setSelectedVulnerabilityCategory: (id: string | null) => void;
    setSelectedThreatActor: (id: string | null) => void;
    setSelectedChainStage: (id: string | null) => void;
    openLearningPanel: (content: LearningContent) => void;
    closeLearningPanel: () => void;
    setSidebarOpen: (open: boolean) => void;
}
