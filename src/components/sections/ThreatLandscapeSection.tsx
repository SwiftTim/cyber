import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { TrendingUp, Globe, BarChart3, Info } from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import { threatRegions } from '../../data/threatLandscape';
import { SectionHeader, SeverityBadge } from '../shared/UIComponents';
import { useAppStore } from '../../store';
import type { ThreatRegion, LearningContent } from '../../types';

// CartoDB Dark Matter tiles - perfect for Cyber Audit/SOC look
const TILE_LAYER = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

// Severity colors for GeoJSON styling
const severityColor: Record<string, string> = {
    critical: '#EF4444',
    high: '#F59E0B',
    medium: '#38BDF8',
    low: '#22C55E',
};

// Simplified GeoJSON URL (Natural Earth simplified dataset)
const GEOJSON_URL = 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson';

function buildRegionLearning(region: ThreatRegion): LearningContent {
    return {
        id: region.id,
        title: `Threat Report: ${region.name}`,
        definition: region.description,
        explanation: `Threat Level: ${region.threatLevel.toUpperCase()}. Attack Volume: ${region.attackCount.toLocaleString()} incidents tracked. Primary actors identified: ${region.topActors.join(', ')}.`,
        attackExample: `Dominant Technique: ${region.primaryThreats[0]}. Common targets include critical infrastructure and financial sectors within the ${region.name}.`,
        prevention: [
            'Implement multi-layered perimeter defense',
            'Deploy regional threat-hunting sensors',
            'Maintain up-to-date localized indicator of compromise (IoC) lists',
        ],
        references: [
            { label: 'CISA Regional Support', url: 'https://www.cisa.gov/about/regions' },
            { label: 'ENISA Threat Landscape', url: 'https://www.enisa.europa.eu/topics/threat-risk-management/threat-landscape' },
        ],
    };
}

const ThreatTrendChart: React.FC = () => {
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: '#1E293B',
            borderColor: '#334155',
            textStyle: { color: '#F8FAFC', fontSize: 10 },
        },
        grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            axisLabel: { color: '#64748B', fontSize: 10 },
            axisLine: { lineStyle: { color: '#334155' } }
        },
        yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: '#1E293B' } },
            axisLabel: { color: '#64748B', fontSize: 10 },
        },
        series: [
            {
                name: 'Total Attacks',
                type: 'line',
                smooth: true,
                data: [120, 132, 101, 134, 90, 230, 210, 201, 234, 290, 330, 310],
                areaStyle: {
                    color: {
                        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [{ offset: 0, color: 'rgba(56, 189, 248, 0.3)' }, { offset: 1, color: 'rgba(56, 189, 248, 0)' }]
                    }
                },
                itemStyle: { color: '#38BDF8' },
                showSymbol: false,
            }
        ]
    };
    return <ReactECharts option={option} style={{ height: '160px' }} />;
};

const RegionDetailCard: React.FC<{ region: ThreatRegion; onClose: () => void }> = ({ region, onClose }) => {
    const { openLearningPanel } = useAppStore();

    return (
        <div className="rounded-lg p-5 animate-in fade-in slide-in-from-right-4 duration-300"
            style={{ background: '#1E293B', border: `1px solid ${severityColor[region.threatLevel]}40` }}>
            <div className="flex items-start justify-between mb-3 gap-3">
                <div>
                    <h3 className="font-600 text-white mb-1">{region.name}</h3>
                    <SeverityBadge severity={region.threatLevel} />
                </div>
                <button onClick={onClose} className="text-xs px-2 py-1 rounded transition-colors hover:bg-slate-700"
                    style={{ color: '#94A3B8', background: '#263348', border: '1px solid #334155' }}>
                    Close
                </button>
            </div>

            <p className="text-sm mb-4 leading-relaxed" style={{ color: '#94A3B8' }}>{region.description}</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded p-3 bg-[#0F172A]/50 border border-slate-700/50">
                    <div className="text-xs mb-1 text-slate-500">Attack Volume</div>
                    <div className="font-700 text-white text-base">{(region.attackCount / 1000).toFixed(1)}K</div>
                </div>
                <div className="rounded p-3 bg-[#0F172A]/50 border border-slate-700/50">
                    <div className="text-xs mb-1 text-slate-500">Growth</div>
                    <div className="font-700 text-amber-500 text-base">↑ {region.trendPct}%</div>
                </div>
            </div>

            <div className="space-y-3">
                <div>
                    <div className="text-[10px] font-700 uppercase tracking-widest mb-2 text-slate-500">Primary Threats</div>
                    <div className="flex flex-wrap gap-1.5">
                        {region.primaryThreats.map((t) => (
                            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full font-600 tracking-wide"
                                style={{ background: 'rgba(56,189,248,0.12)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.2)' }}>
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="text-[10px] font-700 uppercase tracking-widest mb-2 text-slate-500">Notable Actors</div>
                    <div className="flex flex-wrap gap-1.5">
                        {region.topActors.map((a) => (
                            <span key={a} className="text-[10px] px-2 py-0.5 rounded-full font-600 tracking-wide"
                                style={{ background: 'rgba(239,68,68,0.08)', color: '#F87171', border: '1px solid rgba(239,68,68,0.2)' }}>
                                {a}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <button
                onClick={() => openLearningPanel(buildRegionLearning(region))}
                className="mt-6 flex items-center justify-center gap-2 w-full px-4 py-2 rounded text-xs font-600 transition-all hover:brightness-110"
                style={{ background: '#38BDF8', color: '#0F172A' }}
            >
                <Info size={14} /> Full Intelligence Report
            </button>
        </div>
    );
};

export const ThreatLandscapeSection: React.FC = () => {
    const [geoData, setGeoData] = useState<any>(null);
    const [selectedRegion, setSelectedRegion] = useState<ThreatRegion | null>(null);
    const [hoverRegion, setHoverRegion] = useState<string | null>(null);

    useEffect(() => {
        fetch(GEOJSON_URL)
            .then(res => res.json())
            .then(data => setGeoData(data))
            .catch(err => console.error("Map data failed to load:", err));
    }, []);

    // Map region name to threat data
    const getThreatData = (countryName: string): ThreatRegion | undefined => {
        // Basic mapping for demo - normally you'd map individual countries to regions
        if (['United States of America', 'Canada', 'Mexico'].includes(countryName)) return threatRegions.find(r => r.id === 'north-america');
        if (['Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru'].includes(countryName)) return threatRegions.find(r => r.id === 'south-america');
        if (['France', 'Germany', 'United Kingdom', 'Italy', 'Spain', 'Ukraine', 'Russia'].includes(countryName)) return threatRegions.find(r => r.id === 'europe');
        if (['China', 'Japan', 'India', 'South Korea', 'Vietnam', 'Israel', 'Saudi Arabia'].includes(countryName)) return threatRegions.find(r => r.id === 'asia');
        if (['South Africa', 'Nigeria', 'Egypt', 'Kenya', 'Ethiopia', 'Morocco'].includes(countryName)) return threatRegions.find(r => r.id === 'africa');
        if (['Australia', 'New Zealand', 'Fiji', 'Papua New Guinea'].includes(countryName)) return threatRegions.find(r => r.id === 'oceania');
        return undefined;
    };

    const style = (feature: any) => {
        const data = getThreatData(feature.properties.name);
        const color = data ? severityColor[data.threatLevel] : '#334155';
        return {
            fillColor: color,
            weight: 1,
            opacity: 0.8,
            color: '#0F172A',
            fillOpacity: data ? (hoverRegion === feature.properties.name ? 0.7 : 0.3) : 0.1,
        };
    };

    const onEachFeature = (feature: any, layer: L.Layer) => {
        const data = getThreatData(feature.properties.name);
        layer.on({
            mouseover: (e: any) => {
                setHoverRegion(feature.properties.name);
                const l = e.target;
                l.setStyle({ fillOpacity: 0.8, weight: 2 });
            },
            mouseout: (e: any) => {
                setHoverRegion(null);
                const l = e.target;
                l.setStyle({ fillOpacity: data ? 0.3 : 0.1, weight: 1 });
            },
            click: () => {
                if (data) setSelectedRegion(data);
            },
        });
    };

    return (
        <section id="threat-landscape" className="py-24 px-4 sm:px-6 relative overflow-hidden" style={{ background: '#0B1120' }}>
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, #38BDF8, transparent)' }} />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #EF4444, transparent)' }} />

            <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader
                    eyebrow="Intelligence Layer"
                    title="Global Threat Atlas"
                    subtitle="Enterprise-grade geospatial visualization. Powered by OpenStreetMap & Natural Earth datasets. Monitored threat vectors are updated every 60 seconds (simulated)."
                />

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                    {/* Main Map Container */}
                    <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-[#1E293B] group">
                        <div className="h-[500px] relative">
                            <MapContainer
                                center={[20, 0]}
                                zoom={2}
                                minZoom={2}
                                maxBounds={[[-90, -180], [90, 180]]}
                                style={{ height: '100%', width: '100%', background: '#0F172A' }}
                                zoomControl={false}
                            >
                                <TileLayer url={TILE_LAYER} attribution={ATTRIBUTION} />
                                {geoData && (
                                    <GeoJSON
                                        data={geoData}
                                        style={style}
                                        onEachFeature={onEachFeature}
                                    />
                                )}
                            </MapContainer>

                            {/* Hover Legend */}
                            {hoverRegion && (
                                <div className="absolute top-4 left-4 z-[1000] pointer-events-none px-3 py-2 rounded-lg backdrop-blur-md border border-white/10 bg-slate-900/80 shadow-xl scale-75 origin-top-left">
                                    <div className="text-[10px] font-700 text-slate-500 uppercase tracking-widest">Region Focal Point</div>
                                    <div className="text-white font-600">{hoverRegion}</div>
                                </div>
                            )}

                            {/* Map Floating Controls */}
                            <div className="absolute bottom-4 right-4 z-[1000] flex flex-col gap-2">
                                <div className="px-3 py-2 rounded-lg bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-lg">
                                    <div className="flex items-center gap-4">
                                        {Object.entries(severityColor).map(([lvl, color]) => (
                                            <div key={lvl} className="flex items-center gap-1.5">
                                                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                                                <span className="text-[8px] uppercase tracking-tighter font-700 text-slate-400">{lvl}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Trend Analysis */}
                        <div className="p-6 bg-[#0F172A]/80 border-t border-slate-800 backdrop-blur-md grid md:grid-cols-2 gap-8">
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <BarChart3 size={14} className="text-sky-400" />
                                    <span className="text-xs font-700 uppercase tracking-widest text-slate-400">Global Incident Velocity</span>
                                </div>
                                <ThreatTrendChart />
                            </div>
                            <div className="flex flex-col justify-center gap-4">
                                <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
                                    <h4 className="text-xs font-700 text-white flex items-center gap-2 mb-2">
                                        <Globe size={14} className="text-sky-400" />
                                        Atlas Methodology
                                    </h4>
                                    <p className="text-xs leading-relaxed text-slate-400">
                                        Geospatial markers are mapped via <strong className="text-slate-200">ISO 3166-1 alpha-3</strong> codes.
                                        Risk scoring is calculated through a weighted average of attack intensity, actor activity,
                                        and infrastructure vulnerability coefficients.
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <div className="text-[10px] text-slate-500 uppercase font-700 mb-1">Source Health</div>
                                        <div className="flex items-center gap-1">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-[10px] font-600 text-slate-300">Live Intel Active</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 text-right">
                                        <div className="text-[10px] text-slate-500 uppercase font-700 mb-1">Data Latency</div>
                                        <div className="text-[10px] font-600 text-slate-300">&lt; 14ms (EDGE)</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Side Intelligence Panel */}
                    <div className="flex flex-col gap-6">
                        {selectedRegion ? (
                            <RegionDetailCard
                                region={selectedRegion}
                                onClose={() => setSelectedRegion(null)}
                            />
                        ) : (
                            <div
                                className="rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-900/30 border border-slate-800 border-dashed aspect-video lg:aspect-square"
                            >
                                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-slate-800/50 border border-slate-700/50 group-hover:scale-110 transition-transform">
                                    <Globe size={24} className="text-slate-600" />
                                </div>
                                <h4 className="text-sm font-600 text-white mb-2">Satellite View Pending</h4>
                                <p className="text-xs text-slate-500 max-w-[200px]">
                                    Select a geospatial region to initiate deep-packet intelligence interrogation.
                                </p>
                            </div>
                        )}

                        {/* Quick Metrics */}
                        <div className="grid grid-cols-2 gap-3">
                            {threatRegions.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => setSelectedRegion(r)}
                                    className="group text-left p-3 rounded-xl transition-all hover:bg-slate-800/50 border border-slate-800/50 hover:border-slate-700"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full mt-1" style={{ background: severityColor[r.threatLevel] }} />
                                        <TrendingUp size={12} className="text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="text-[10px] font-700 text-white mb-0.5 truncate">{r.name}</div>
                                    <div className="text-[9px] font-600 text-slate-500">↑ {r.trendPct}% Vol</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
