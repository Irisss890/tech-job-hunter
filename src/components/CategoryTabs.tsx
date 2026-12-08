import React from 'react';
import type { IndustryCategory, Specialization, CompanyType } from '../types/job';
import { Sparkles, Cpu, BarChart3, GraduationCap, Link, Mail, Globe, Flame, Building2, Zap, Layers, Wand2, Bot, Database, MapPin } from 'lucide-react';

export type RegionFilter = 'All' | 'National' | 'Germany' | 'International';

interface CategoryTabsProps {
  activeRegion: RegionFilter;
  onSelectRegion: (region: RegionFilter) => void;
  activeLocation: string;
  onSelectLocation: (location: string) => void;
  availableLocations: Array<{ location: string; count: number }>;
  activeCompanyType: CompanyType | 'All';
  onSelectCompanyType: (type: CompanyType | 'All') => void;
  activeIndustry: IndustryCategory | 'All';
  onSelectIndustry: (ind: IndustryCategory | 'All') => void;
  activeSpecialization: Specialization | 'All' | 'MNC Apprenticeships' | 'Direct Apply' | 'Cold Mail';
  onSelectSpecialization: (spec: any) => void;
  countsByIndustry: Record<string, number>;
  nationalCount: number;
  germanyCount: number;
  internationalCount: number;
  mncCount: number;
  ogStartupCount: number;
  growthTechCount: number;
}

const INDUSTRIES: Array<IndustryCategory | 'All'> = [
  'All',
  'Tech & IT',
  'Automobile & Mobility',
  'Marketing & AdTech',
  'MNC Apprenticeships',
  'FinTech & Banking'
];

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeRegion,
  onSelectRegion,
  activeLocation,
  onSelectLocation,
  availableLocations,
  activeCompanyType,
  onSelectCompanyType,
  activeIndustry,
  onSelectIndustry,
  activeSpecialization,
  onSelectSpecialization,
  countsByIndustry,
  nationalCount,
  germanyCount,
  internationalCount,
  mncCount,
  ogStartupCount,
  growthTechCount
}) => {
  return (
    <div style={{ marginBottom: '24px' }}>
      
      {/* CHOOSE REGIONAL SCOPE + CUSTOM LOCATION PICKER */}
      <div 
        className="glass-panel" 
        style={{
          padding: '16px 20px',
          marginBottom: '16px',
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid var(--border-highlight)',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.15)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={18} color="var(--primary)" />
            <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)', letterSpacing: '0.02em' }}>
              CHOOSE REGION &amp; LOCATION:
            </strong>
          </div>

          {/* Interactive Location Picker Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={15} color="#38bdf8" />
              <label htmlFor="location-select" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>
                City / Location:
              </label>
            </div>
            <select
              id="location-select"
              value={activeLocation}
              onChange={(e) => onSelectLocation(e.target.value)}
              style={{
                background: 'rgba(15, 23, 42, 0.95)',
                color: '#38bdf8',
                border: activeLocation !== 'All' ? '1px solid #06b6d4' : '1px solid var(--border-glass)',
                borderRadius: 'var(--radius-sm)',
                padding: '7px 12px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="All">All Locations ({availableLocations.reduce((acc, l) => acc + l.count, 0)})</option>
              {availableLocations.map(({ location, count }) => (
                <option key={location} value={location}>
                  {location} ({count})
                </option>
              ))}
            </select>
            {activeLocation !== 'All' && (
              <button
                onClick={() => onSelectLocation('All')}
                className="btn-secondary"
                style={{ padding: '6px 10px', fontSize: '0.75rem' }}
              >
                Reset Location
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>

          {/* OPTION 1: ALL OPPORTUNITIES */}
          <button
            onClick={() => onSelectRegion('All')}
            style={{
              background: activeRegion === 'All'
                ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(139, 92, 246, 0.35) 100%)'
                : 'rgba(255, 255, 255, 0.04)',
              color: activeRegion === 'All' ? '#a5b4fc' : 'var(--text-muted)',
              border: activeRegion === 'All'
                ? '2px solid #6366f1'
                : '1px solid var(--border-glass)',
              boxShadow: activeRegion === 'All' ? '0 0 20px rgba(99, 102, 241, 0.35)' : 'none',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ fontSize: '1.5rem' }}>✨</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800 }}>
                  ALL OPPORTUNITIES
                </strong>
                <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                  Combined Global Database
                </span>
              </div>
            </div>
            <span
              style={{
                background: activeRegion === 'All' ? '#6366f1' : 'rgba(255,255,255,0.08)',
                color: activeRegion === 'All' ? '#ffffff' : 'var(--text-main)',
                fontWeight: 800,
                fontSize: '0.8rem',
                padding: '3px 10px',
                borderRadius: '9999px'
              }}
            >
              {nationalCount + germanyCount + internationalCount}
            </span>
          </button>

          {/* OPTION 2: NATIONAL (INDIA) */}
          <button
            onClick={() => onSelectRegion('National')}
            style={{
              background: activeRegion === 'National'
                ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.25) 0%, rgba(217, 119, 6, 0.35) 100%)'
                : 'rgba(255, 255, 255, 0.04)',
              color: activeRegion === 'National' ? '#fef08a' : 'var(--text-muted)',
              border: activeRegion === 'National'
                ? '2px solid #f59e0b'
                : '1px solid var(--border-glass)',
              boxShadow: activeRegion === 'National' ? '0 0 20px rgba(245, 158, 11, 0.35)' : 'none',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ fontSize: '1.5rem' }}>🇮🇳</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800 }}>
                  INDIA HUBS
                </strong>
                <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                  Bengaluru, Hyd, Pune, NCR, Mumbai, Chennai
                </span>
              </div>
            </div>
            <span
              style={{
                background: activeRegion === 'National' ? '#f59e0b' : 'rgba(255,255,255,0.08)',
                color: activeRegion === 'National' ? '#0f172a' : 'var(--text-main)',
                fontWeight: 800,
                fontSize: '0.8rem',
                padding: '3px 10px',
                borderRadius: '9999px'
              }}
            >
              {nationalCount}
            </span>
          </button>

          {/* OPTION 3: GERMANY (EUROPE) */}
          <button
            onClick={() => onSelectRegion('Germany')}
            style={{
              background: activeRegion === 'Germany'
                ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.25) 0%, rgba(245, 158, 11, 0.35) 100%)'
                : 'rgba(255, 255, 255, 0.04)',
              color: activeRegion === 'Germany' ? '#fca5a5' : 'var(--text-muted)',
              border: activeRegion === 'Germany'
                ? '2px solid #ef4444'
                : '1px solid var(--border-glass)',
              boxShadow: activeRegion === 'Germany' ? '0 0 20px rgba(239, 68, 68, 0.35)' : 'none',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ fontSize: '1.5rem' }}>🇩🇪</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800 }}>
                  GERMANY (EUROPE)
                </strong>
                <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                  Munich, Berlin, Stuttgart, Frankfurt
                </span>
              </div>
            </div>
            <span
              style={{
                background: activeRegion === 'Germany' ? '#ef4444' : 'rgba(255,255,255,0.08)',
                color: activeRegion === 'Germany' ? '#ffffff' : 'var(--text-main)',
                fontWeight: 800,
                fontSize: '0.8rem',
                padding: '3px 10px',
                borderRadius: '9999px'
              }}
            >
              {germanyCount}
            </span>
          </button>

          {/* OPTION 4: INTERNATIONAL (GLOBAL) */}
          <button
            onClick={() => onSelectRegion('International')}
            style={{
              background: activeRegion === 'International'
                ? 'linear-gradient(135deg, rgba(6, 182, 212, 0.25) 0%, rgba(59, 130, 246, 0.35) 100%)'
                : 'rgba(255, 255, 255, 0.04)',
              color: activeRegion === 'International' ? '#38bdf8' : 'var(--text-muted)',
              border: activeRegion === 'International'
                ? '2px solid #06b6d4'
                : '1px solid var(--border-glass)',
              boxShadow: activeRegion === 'International' ? '0 0 20px rgba(6, 182, 212, 0.35)' : 'none',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ fontSize: '1.5rem' }}>🌐</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800 }}>
                  INTERNATIONAL (GLOBAL)
                </strong>
                <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                  US, UK, Canada &amp; Global Remote
                </span>
              </div>
            </div>
            <span
              style={{
                background: activeRegion === 'International' ? '#06b6d4' : 'rgba(255,255,255,0.08)',
                color: activeRegion === 'International' ? '#0f172a' : 'var(--text-main)',
                fontWeight: 800,
                fontSize: '0.8rem',
                padding: '3px 10px',
                borderRadius: '9999px'
              }}
            >
              {internationalCount}
            </span>
          </button>

        </div>
      </div>

      {/* COMPANY TYPE SELECTOR BAR */}
      <div 
        className="glass-panel" 
        style={{
          padding: '12px 18px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          background: 'rgba(15, 23, 42, 0.6)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '6px' }}>
          <Layers size={16} color="var(--primary)" />
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Company Type Filter:
          </span>
        </div>

        <button
          onClick={() => onSelectCompanyType('All')}
          style={{
            background: activeCompanyType === 'All' ? 'var(--primary)' : 'rgba(255, 255, 255, 0.05)',
            color: activeCompanyType === 'All' ? 'white' : 'var(--text-muted)',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 14px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          All Scale Types
        </button>

        <button
          onClick={() => onSelectCompanyType('MNC / Enterprise')}
          style={{
            background: activeCompanyType === 'MNC / Enterprise' ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)',
            color: activeCompanyType === 'MNC / Enterprise' ? '#93c5fd' : 'var(--text-muted)',
            border: activeCompanyType === 'MNC / Enterprise' ? '1px solid #3b82f6' : '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 14px',
            fontSize: '0.8rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <Building2 size={14} color="#93c5fd" />
          MNC / Enterprise Giants ({mncCount})
        </button>

        <button
          onClick={() => onSelectCompanyType('OG Startup')}
          style={{
            background: activeCompanyType === 'OG Startup' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(255, 255, 255, 0.05)',
            color: activeCompanyType === 'OG Startup' ? '#fca5a5' : 'var(--text-muted)',
            border: activeCompanyType === 'OG Startup' ? '1px solid #ef4444' : '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 14px',
            fontSize: '0.8rem',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <Flame size={14} color="#fca5a5" />
          OG Startups &amp; Unicorns ({ogStartupCount})
        </button>

        <button
          onClick={() => onSelectCompanyType('Growth Tech')}
          style={{
            background: activeCompanyType === 'Growth Tech' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.05)',
            color: activeCompanyType === 'Growth Tech' ? '#6ee7b7' : 'var(--text-muted)',
            border: activeCompanyType === 'Growth Tech' ? '1px solid #10b981' : '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 14px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <Zap size={14} color="#6ee7b7" />
          Growth Tech ({growthTechCount})
        </button>
      </div>

      {/* Primary Industry Category Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '8px', borderBottom: '1px solid var(--border-glass)' }}>
        {INDUSTRIES.map((ind) => {
          const isActive = activeIndustry === ind;
          const count = countsByIndustry[ind] || 0;
          return (
            <button
              key={ind}
              onClick={() => onSelectIndustry(ind)}
              style={{
                background: isActive ? 'rgba(99, 102, 241, 0.18)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--text-muted)',
                border: 'none',
                borderBottom: isActive ? '3px solid #6366f1' : '3px solid transparent',
                padding: '10px 16px',
                fontSize: '0.875rem',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.15s ease'
              }}
            >
              <span>{ind === 'All' ? 'All Industries' : ind}</span>
              <span 
                style={{
                  background: isActive ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.08)',
                  color: isActive ? '#a5b4fc' : 'var(--text-dim)',
                  borderRadius: '9999px',
                  padding: '2px 8px',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Special Highlight Filter Chips */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 600 }}>Target Roles:</span>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'Prompt Engineer' ? 'All' : 'Prompt Engineer')}
          className={activeSpecialization === 'Prompt Engineer' ? 'badge-agentic' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Wand2 size={14} color={activeSpecialization === 'Prompt Engineer' ? '#38bdf8' : 'var(--text-muted)'} />
          Prompt Engineer
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'Agentic AI' ? 'All' : 'Agentic AI')}
          className={activeSpecialization === 'Agentic AI' ? 'badge-agentic' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Sparkles size={14} color={activeSpecialization === 'Agentic AI' ? '#38bdf8' : 'var(--text-muted)'} />
          Agentic AI
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'AI Engineer' ? 'All' : 'AI Engineer')}
          className={activeSpecialization === 'AI Engineer' ? 'badge-agentic' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Bot size={14} color={activeSpecialization === 'AI Engineer' ? '#38bdf8' : 'var(--text-muted)'} />
          AI Engineer
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'ML Engineer' ? 'All' : 'ML Engineer')}
          className={activeSpecialization === 'ML Engineer' ? 'badge-ml' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Cpu size={14} color={activeSpecialization === 'ML Engineer' ? '#34d399' : 'var(--text-muted)'} />
          ML Engineer
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'Data Analyst' ? 'All' : 'Data Analyst')}
          className={activeSpecialization === 'Data Analyst' ? 'badge-da' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <BarChart3 size={14} color={activeSpecialization === 'Data Analyst' ? '#fbbf24' : 'var(--text-muted)'} />
          Data Analyst
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'Data Engineer' ? 'All' : 'Data Engineer')}
          className={activeSpecialization === 'Data Engineer' ? 'badge-da' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Database size={14} color={activeSpecialization === 'Data Engineer' ? '#fbbf24' : 'var(--text-muted)'} />
          Data Engineer
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'MNC Apprenticeships' ? 'All' : 'MNC Apprenticeships')}
          className={activeSpecialization === 'MNC Apprenticeships' ? 'badge-mnc' : 'btn-secondary'}
          style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <GraduationCap size={14} color={activeSpecialization === 'MNC Apprenticeships' ? '#60a5fa' : 'var(--text-muted)'} />
          MNC Apprenticeships
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'Direct Apply' ? 'All' : 'Direct Apply')}
          className="btn-secondary"
          style={{
            padding: '6px 14px',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            borderColor: activeSpecialization === 'Direct Apply' ? '#6366f1' : undefined
          }}
        >
          <Link size={14} />
          Direct Apply Only
        </button>

        <button
          onClick={() => onSelectSpecialization(activeSpecialization === 'Cold Mail' ? 'All' : 'Cold Mail')}
          className="btn-secondary"
          style={{
            padding: '6px 14px',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            borderColor: activeSpecialization === 'Cold Mail' ? '#f59e0b' : undefined
          }}
        >
          <Mail size={14} />
          Cold Mail Only
        </button>
      </div>
    </div>
  );
};
