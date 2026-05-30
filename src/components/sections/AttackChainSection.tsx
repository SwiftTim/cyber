import React, { useCallback, useState } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    Handle,
    Position,
    type NodeTypes,
    type Node,
    type Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { SectionHeader } from '../shared/UIComponents';
import { useAppStore } from '../../store';
import type { LearningContent } from '../../types';

interface ChainNodeData {
    stage: string;
    description: string;
    tools: string[];
    indicators: string[];
    mitreRef: string[];
    color: string;
    stepNum: number;
}

const chainStages: (ChainNodeData & { id: string })[] = [
    {
        id: 'recon',
        stage: 'Reconnaissance',
        stepNum: 1,
        color: '#64748B',
        description: 'Gather intelligence on the target using passive and active techniques to identify entry points, personnel, and infrastructure.',
        tools: ['Maltego', 'Shodan', 'theHarvester', 'Recon-ng', 'OSINT Framework'],
        indicators: ['Unusual search queries', 'WHOIS lookups', 'LinkedIn scraping patterns', 'DNS zone transfer attempts'],
        mitreRef: ['TA0043', 'T1595', 'T1589', 'T1590'],
    },
    {
        id: 'initial-access',
        stage: 'Initial Access',
        stepNum: 2,
        color: '#F59E0B',
        description: 'Gain entry into the target environment via phishing, exploitation of public-facing vulnerabilities, or supply chain compromise.',
        tools: ['GoPhish', 'Metasploit', 'SQLMap', 'Cobalt Strike', 'EvilGinx2'],
        indicators: ['Failed login spikes', 'New process spawned by Office/PDF', 'Unexpected outbound connections', 'Antivirus alerts'],
        mitreRef: ['TA0001', 'T1566', 'T1190', 'T1195'],
    },
    {
        id: 'execution',
        stage: 'Execution',
        stepNum: 3,
        color: '#FB923C',
        description: 'Run malicious code on the target system using scripting languages, native binaries, or exploit payloads.',
        tools: ['PowerShell Empire', 'Cobalt Strike', 'Metasploit', 'CS Beacon', 'LOLBins'],
        indicators: ['PowerShell ScriptBlock logs', 'Unusual parent-child processes', 'Encoded command lines', 'WMI activity'],
        mitreRef: ['TA0002', 'T1059', 'T1204'],
    },
    {
        id: 'persistence',
        stage: 'Persistence',
        stepNum: 4,
        color: '#EF4444',
        description: 'Ensure access survives reboots and credential changes through registry modifications, scheduled tasks, and backdoors.',
        tools: ['Mimikatz', 'SharPersist', 'Autoruns', 'Task Scheduler', 'SC.exe'],
        indicators: ['New Run keys', 'Scheduled task creation (Event 4698)', 'New services installed', 'Startup folder modifications'],
        mitreRef: ['TA0003', 'T1547', 'T1543'],
    },
    {
        id: 'privesc',
        stage: 'Privilege Escalation',
        stepNum: 5,
        color: '#E879F9',
        description: 'Escalate from standard user to local admin or SYSTEM/domain admin privileges through local exploits or token manipulation.',
        tools: ['Mimikatz', 'BeRoot', 'PowerSploit', 'SharpUp', 'PrintSpoofer'],
        indicators: ['UAC bypass events', 'Token impersonation API calls', 'Unusual privileged logons', 'Local privilege escalation CVE exploitation'],
        mitreRef: ['TA0004', 'T1068', 'T1548'],
    },
    {
        id: 'lateral',
        stage: 'Lateral Movement',
        stepNum: 6,
        color: '#38BDF8',
        description: 'Move across the network to reach high-value targets using stolen credentials and legitimate remote management tools.',
        tools: ['Impacket', 'CrackMapExec', 'BloodHound', 'Evil-WinRM', 'PsExec'],
        indicators: ['RDP connections between workstations', 'Pass-the-hash (4624 Type 3)', 'WinRM activity', 'ADMIN$ share access'],
        mitreRef: ['TA0008', 'T1021', 'T1550'],
    },
    {
        id: 'exfiltration',
        stage: 'Exfiltration',
        stepNum: 7,
        color: '#A78BFA',
        description: 'Extract target data from the environment via encrypted channels, cloud storage, or DNS tunneling while evading DLP controls.',
        tools: ['Rclone', 'Mega.nz', 'DNScat2', 'Covenant', 'Cobalt Strike'],
        indicators: ['Large file archiving to temp dirs', 'DNS queries with long subdomains', 'Unusual outbound to cloud storage', 'Encrypted traffic spikes'],
        mitreRef: ['TA0010', 'T1041', 'T1048'],
    },
    {
        id: 'impact',
        stage: 'Impact',
        stepNum: 8,
        color: '#F87171',
        description: 'Execute the mission objective: ransomware deployment, data destruction, sabotage, or disruption of business operations.',
        tools: ['LockBit 3.0', 'BlackCat', 'HermeticWiper', 'Cl0p', 'Custom wipers'],
        indicators: ['Mass file modification', 'VSS deletion (vssadmin)', 'Ransom note creation', 'Service/process termination at scale'],
        mitreRef: ['TA0040', 'T1486', 'T1561'],
    },
];

function buildChainLearning(node: typeof chainStages[0]): LearningContent {
    return {
        id: node.id,
        title: `Kill Chain Stage: ${node.stage}`,
        definition: node.description,
        explanation: `MITRE ATT&CK references: ${node.mitreRef.join(', ')}. Occurs at step ${node.stepNum} of 8 in the cyber kill chain.`,
        attackExample: `Common tools used: ${node.tools.join(', ')}`,
        prevention: node.indicators.map((ind) => `Detect: ${ind}`),
        references: [
            { label: 'Unified Kill Chain', url: 'https://www.unifiedkillchain.com/' },
            { label: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
        ],
    };
}

const ChainNode: React.FC<{ data: ChainNodeData }> = ({ data }) => {
    const [expanded, setExpanded] = useState(false);
    const { openLearningPanel } = useAppStore();

    return (
        <div
            className="rounded-lg overflow-hidden"
            style={{
                background: '#1E293B',
                border: `1px solid ${data.color}50`,
                width: 260,
                boxShadow: `0 0 0 1px ${data.color}15`,
            }}
        >
            <Handle type="target" position={Position.Top} style={{ background: data.color, border: 'none' }} />

            {/* Header */}
            <div
                className="flex items-center gap-3 px-4 py-3"
                style={{ borderBottom: expanded ? `1px solid #334155` : 'none' }}
            >
                <div
                    className="w-6 h-6 rounded text-xs font-700 flex items-center justify-center shrink-0"
                    style={{ background: `${data.color}20`, color: data.color }}
                >
                    {data.stepNum}
                </div>
                <span className="font-600 text-sm text-white flex-1">{data.stage}</span>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => openLearningPanel(buildChainLearning({ ...data, id: data.stage.toLowerCase().replace(' ', '-') } as any))}
                        className="p-1 rounded transition-colors hover:bg-white/10"
                        aria-label="Learn more"
                    >
                        <Info size={13} color="#64748B" />
                    </button>
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="p-1 rounded transition-colors hover:bg-white/10"
                        aria-label={expanded ? 'Collapse' : 'Expand'}
                        aria-expanded={expanded}
                    >
                        {expanded ? <ChevronUp size={13} color="#64748B" /> : <ChevronDown size={13} color="#64748B" />}
                    </button>
                </div>
            </div>

            {/* Body */}
            {expanded && (
                <div className="px-4 pb-4 pt-3 space-y-3">
                    <p className="text-xs leading-relaxed" style={{ color: '#94A3B8' }}>
                        {data.description}
                    </p>

                    <div>
                        <div className="text-xs font-600 mb-1.5" style={{ color: '#64748B' }}>TYPICAL TOOLS</div>
                        <div className="flex flex-wrap gap-1">
                            {data.tools.map((t) => (
                                <span
                                    key={t}
                                    className="text-xs px-1.5 py-0.5 rounded"
                                    style={{ background: `${data.color}10`, color: data.color, border: `1px solid ${data.color}20`, fontSize: '10px' }}
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-600 mb-1.5" style={{ color: '#64748B' }}>INDICATORS OF COMPROMISE</div>
                        <ul className="space-y-1">
                            {data.indicators.map((ind) => (
                                <li key={ind} className="text-xs flex gap-1.5" style={{ color: '#64748B' }}>
                                    <span style={{ color: data.color }}>→</span> {ind}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            <Handle type="source" position={Position.Bottom} style={{ background: data.color, border: 'none' }} />
        </div>
    );
};

const nodeTypes: NodeTypes = { chainNode: ChainNode };

const buildNodes = (): Node[] =>
    chainStages.map((stage, i) => ({
        id: stage.id,
        type: 'chainNode',
        position: { x: 0, y: i * 130 },
        data: stage,
        draggable: false,
    }));

const buildEdges = (): Edge[] =>
    chainStages.slice(0, -1).map((stage, i) => ({
        id: `e-${stage.id}-${chainStages[i + 1].id}`,
        source: stage.id,
        target: chainStages[i + 1].id,
        animated: true,
        style: { stroke: chainStages[i + 1].color, strokeWidth: 1.5, opacity: 0.6 },
    }));

export const AttackChainSection: React.FC = () => {
    const nodes = useCallback(buildNodes, [])();
    const edges = useCallback(buildEdges, [])();

    return (
        <section
            id="attack-chain"
            className="py-20 px-4 sm:px-6"
            style={{ background: '#0B1120' }}
            aria-labelledby="chain-title"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Cyber Kill Chain"
                    title="Attack Chain Visualization"
                    subtitle="An interactive diagram of the complete attack lifecycle from reconnaissance to impact. Click any stage node to expand tools and indicators, or open the Knowledge Panel for detailed analysis."
                />

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Flow */}
                    <div
                        className="lg:col-span-2 rounded-lg overflow-hidden"
                        style={{ background: '#1E293B', border: '1px solid #334155', height: 700 }}
                    >
                        <ReactFlow
                            nodes={nodes}
                            edges={edges}
                            nodeTypes={nodeTypes}
                            fitView
                            fitViewOptions={{ padding: 0.2 }}
                            minZoom={0.4}
                            maxZoom={1.5}
                            panOnScroll
                            zoomOnScroll={false}
                            proOptions={{ hideAttribution: true }}
                        >
                            <Background color="#334155" gap={20} size={1} />
                            <Controls showInteractive={false} />
                            <MiniMap
                                nodeColor={(n) => (n.data as ChainNodeData).color}
                                style={{ background: '#1E293B' }}
                            />
                        </ReactFlow>
                    </div>

                    {/* Legend and info */}
                    <div className="space-y-4">
                        <div className="rounded-lg p-4" style={{ background: '#1E293B', border: '1px solid #334155' }}>
                            <h3 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                                Kill Chain Stages
                            </h3>
                            <ol className="space-y-2.5">
                                {chainStages.map((s) => (
                                    <li key={s.id} className="flex items-center gap-3">
                                        <div
                                            className="w-5 h-5 rounded text-xs font-700 flex items-center justify-center shrink-0"
                                            style={{ background: `${s.color}15`, color: s.color }}
                                        >
                                            {s.stepNum}
                                        </div>
                                        <span className="text-sm font-500 text-white">{s.stage}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="rounded-lg p-4" style={{ background: '#1E293B', border: '1px solid #334155' }}>
                            <h3 className="text-xs font-600 uppercase tracking-wider mb-3" style={{ color: '#64748B' }}>
                                How to Use
                            </h3>
                            <ul className="space-y-2 text-xs" style={{ color: '#94A3B8' }}>
                                <li className="flex gap-2"><span style={{ color: '#38BDF8' }}>→</span> Click node arrows to expand</li>
                                <li className="flex gap-2"><span style={{ color: '#38BDF8' }}>→</span> Click <Info size={10} className="inline" /> to open Knowledge Base</li>
                                <li className="flex gap-2"><span style={{ color: '#38BDF8' }}>→</span> Drag to pan the canvas</li>
                                <li className="flex gap-2"><span style={{ color: '#38BDF8' }}>→</span> Use minimap for orientation</li>
                            </ul>
                        </div>

                        <div
                            className="rounded-lg p-4"
                            style={{ background: 'rgba(56,189,248,0.05)', border: '1px solid rgba(56,189,248,0.15)' }}
                        >
                            <p className="text-xs leading-relaxed" style={{ color: '#94A3B8' }}>
                                Based on the <strong style={{ color: '#38BDF8' }}>Unified Kill Chain</strong> and{' '}
                                <strong style={{ color: '#38BDF8' }}>MITRE ATT&CK Enterprise</strong>.
                                Each stage maps to specific ATT&CK tactics (TA00xx), with defensive controls documented per phase.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
