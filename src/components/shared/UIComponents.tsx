import React from 'react';
import type { Severity } from '../../types';

interface SeverityBadgeProps {
    severity: Severity;
    score?: number;
}

const severityConfig: Record<Severity, { label: string; className: string }> = {
    critical: { label: 'CRITICAL', className: 'badge-critical' },
    high: { label: 'HIGH', className: 'badge-high' },
    medium: { label: 'MEDIUM', className: 'badge-medium' },
    low: { label: 'LOW', className: 'badge-low' },
};

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, score }) => {
    const config = severityConfig[severity];
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold tracking-wider ${config.className}`}
        >
            {config.label}
            {score !== undefined && <span className="opacity-80">· {score.toFixed(1)}</span>}
        </span>
    );
};

interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    eyebrow,
    title,
    subtitle,
    className = '',
}) => (
    <div className={`mb-10 ${className}`}>
        {eyebrow && (
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: '#38BDF8' }}>
                {eyebrow}
            </p>
        )}
        <h2 className="text-2xl sm:text-3xl font-700 text-white leading-tight mb-3">{title}</h2>
        {subtitle && (
            <p className="text-base max-w-2xl leading-relaxed" style={{ color: '#94A3B8' }}>
                {subtitle}
            </p>
        )}
    </div>
);

interface TagProps {
    children: React.ReactNode;
    color?: string;
}

export const Tag: React.FC<TagProps> = ({ children, color = '#38BDF8' }) => (
    <span
        className="inline-block px-2 py-0.5 rounded text-xs font-medium"
        style={{
            background: `${color}1A`,
            color,
            border: `1px solid ${color}33`,
        }}
    >
        {children}
    </span>
);

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    role?: string;
    tabIndex?: number;
    'aria-label'?: string;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    onClick,
    role,
    tabIndex,
    'aria-label': ariaLabel,
}) => (
    <div
        className={`rounded-lg border card-hover ${className}`}
        style={{
            background: '#1E293B',
            borderColor: '#334155',
        }}
        onClick={onClick}
        role={role}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
        {children}
    </div>
);

export const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
    <div className={`h-px w-full ${className}`} style={{ background: '#334155' }} />
);
