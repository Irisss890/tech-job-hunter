import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { CandidateProfile } from './components/CandidateProfile';
import { HuntControlPanel } from './components/HuntControlPanel';
import { CategoryTabs } from './components/CategoryTabs';
import type { RegionFilter } from './components/CategoryTabs';
import { SpreadsheetGrid } from './components/SpreadsheetGrid';
import { ColdMailDrawer } from './components/ColdMailDrawer';
import { DirectApplyModal } from './components/DirectApplyModal';

import { JOB_DATASET } from './data/jobDataset';
import type { IndustryCategory, Specialization, CompanyType, JobListing } from './types/job';
import { exportToGoogleSheetsCSV } from './utils/csvExporter';

export const App: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('All');
  const [activeLocation, setActiveLocation] = useState<string>('All');
  const [activeCompanyType, setActiveCompanyType] = useState<CompanyType | 'All'>('All');
  const [activeCategory, setActiveCategory] = useState<IndustryCategory | 'All'>('All');
  const [activeSpecialization, setActiveSpecialization] = useState<
    Specialization | 'All' | 'MNC Apprenticeships' | 'Direct Apply' | 'Cold Mail'
  >('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Python',
    'Prompt Engineering',
    'PyTorch / AI Agents',
    'Agentic AI',
    'SQL & Analytics'
  ]);
  const [isHunting, setIsHunting] = useState<boolean>(false);
  const [huntPhaseText, setHuntPhaseText] = useState<string>('HUNT 500+ JOBS');
  const [coldMailListing, setColdMailListing] = useState<JobListing | null>(null);
  const [directApplyListing, setDirectApplyListing] = useState<JobListing | null>(null);

  // Switch region cleanly and reset city selection so stale cities never hide results
  const handleSelectRegion = (region: RegionFilter) => {
    setActiveRegion(region);
    setActiveLocation('All');
  };

  // Skill toggle handler
  const handleToggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  // Trigger Hunt scanner effect
  const handleTriggerHunt = () => {
    setIsHunting(true);
    setHuntPhaseText('Scanning India, Germany & Global portals...');

    setTimeout(() => {
      setHuntPhaseText('Syncing city-level & remote opportunities...');
    }, 800);

    setTimeout(() => {
      setHuntPhaseText('Evaluating AI, ML & Data match probabilities...');
    }, 1600);

    setTimeout(() => {
      setIsHunting(false);
      setHuntPhaseText('HUNT 500+ JOBS');
    }, 2400);
  };

  // Compute regional counts, dynamic city/location options, and industry/company-type histograms
  const { countsByIndustry, availableLocations, nationalCount, germanyCount, internationalCount, mncCount, ogStartupCount, growthTechCount } = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    const locationMap: Record<string, number> = {};
    let natCount = 0;
    let gerCount = 0;
    let intCount = 0;

    let mnc = 0;
    let og = 0;
    let growth = 0;

    JOB_DATASET.forEach(item => {
      if (item.isGermanyRole) {
        gerCount++;
      } else if (item.isIndiaRole) {
        natCount++;
      } else {
        intCount++;
      }

      const matchesRegion =
        activeRegion === 'All' ||
        (activeRegion === 'National' && item.isIndiaRole) ||
        (activeRegion === 'Germany' && item.isGermanyRole) ||
        (activeRegion === 'International' && !item.isIndiaRole && !item.isGermanyRole);

      if (matchesRegion) {
        locationMap[item.location] = (locationMap[item.location] || 0) + 1;

        if (activeLocation === 'All' || item.location === activeLocation) {
          counts['All'] = (counts['All'] || 0) + 1;
          counts[item.industry] = (counts[item.industry] || 0) + 1;

          if (item.companyType === 'MNC / Enterprise') mnc++;
          if (item.companyType === 'OG Startup') og++;
          if (item.companyType === 'Growth Tech') growth++;
        }
      }
    });

    const sortedLocations = Object.entries(locationMap)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([location, count]) => ({ location, count }));

    return {
      countsByIndustry: counts,
      availableLocations: sortedLocations,
      nationalCount: natCount,
      germanyCount: gerCount,
      internationalCount: intCount,
      mncCount: mnc,
      ogStartupCount: og,
      growthTechCount: growth
    };
  }, [activeRegion, activeLocation]);

  // Filtered listings computation
  const filteredListings = useMemo(() => {
    return JOB_DATASET.filter(item => {
      // 1. REGIONAL SCOPE FILTER (ALL vs INDIA vs GERMANY vs INTERNATIONAL)
      if (activeRegion === 'National' && !item.isIndiaRole) {
        return false;
      }
      if (activeRegion === 'Germany' && !item.isGermanyRole) {
        return false;
      }
      if (activeRegion === 'International' && (item.isIndiaRole || item.isGermanyRole)) {
        return false;
      }

      // 2. USER-SELECTED CITY / LOCATION FILTER
      if (activeLocation !== 'All' && item.location !== activeLocation) {
        return false;
      }

      // 3. COMPANY TYPE FILTER (MNCs vs OG Startups vs Growth Tech)
      if (activeCompanyType !== 'All' && item.companyType !== activeCompanyType) {
        return false;
      }

      // 4. INDUSTRY CATEGORY FILTER
      if (activeCategory !== 'All' && item.industry !== activeCategory) {
        return false;
      }

      // 5. SPECIALIZATION / APPLY MODE FILTER
      if (activeSpecialization !== 'All') {
        if (activeSpecialization === 'MNC Apprenticeships') {
          if (item.industry !== 'MNC Apprenticeships') return false;
        } else if (activeSpecialization === 'Direct Apply') {
          if (item.applyMode !== 'Direct Apply') return false;
        } else if (activeSpecialization === 'Cold Mail') {
          if (item.applyMode !== 'Cold Mail') return false;
        } else if (activeSpecialization === 'ML Engineer') {
          if (item.specialization !== 'ML Engineer' && item.specialization !== 'Machine Learning') return false;
        } else if (activeSpecialization === 'Data Analyst') {
          if (item.specialization !== 'Data Analyst' && item.specialization !== 'Data Analytics') return false;
        } else {
          if (item.specialization !== activeSpecialization) return false;
        }
      }

      // 6. SEARCH QUERY FILTER
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesComp = item.company.toLowerCase().includes(q);
        const matchesType = item.companyType.toLowerCase().includes(q);
        const matchesTitle = item.roleTitle.toLowerCase().includes(q);
        const matchesSpec = item.specialization.toLowerCase().includes(q);
        const matchesLocation = item.location.toLowerCase().includes(q);
        const matchesInd = item.industry.toLowerCase().includes(q);
        return matchesComp || matchesType || matchesTitle || matchesSpec || matchesLocation || matchesInd;
      }

      return true;
    });
  }, [activeRegion, activeLocation, activeCompanyType, activeCategory, activeSpecialization, searchQuery]);

  // Export CSV handler
  const handleExportCSV = () => {
    exportToGoogleSheetsCSV(filteredListings, selectedSkills);
  };

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '24px 20px 60px 20px' }}>
      {/* Header */}
      <Header totalListingsCount={JOB_DATASET.length} />

      {/* Candidate Profile Bar */}
      <CandidateProfile
        selectedSkills={selectedSkills}
        onToggleSkill={handleToggleSkill}
      />

      {/* Hunt Control Panel */}
      <HuntControlPanel
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isHunting={isHunting}
        onTriggerHunt={handleTriggerHunt}
        huntPhaseText={huntPhaseText}
        onExportCSV={handleExportCSV}
        filteredCount={filteredListings.length}
      />

      {/* Regional Scope Cards, Location Selector, Company Type Filter Bar, & Category Tabs */}
      <CategoryTabs
        activeRegion={activeRegion}
        onSelectRegion={handleSelectRegion}
        activeLocation={activeLocation}
        onSelectLocation={setActiveLocation}
        availableLocations={availableLocations}
        activeCompanyType={activeCompanyType}
        onSelectCompanyType={setActiveCompanyType}
        activeIndustry={activeCategory}
        onSelectIndustry={setActiveCategory}
        activeSpecialization={activeSpecialization}
        onSelectSpecialization={setActiveSpecialization}
        countsByIndustry={countsByIndustry}
        nationalCount={nationalCount}
        germanyCount={germanyCount}
        internationalCount={internationalCount}
        mncCount={mncCount}
        ogStartupCount={ogStartupCount}
        growthTechCount={growthTechCount}
      />

      {/* Interactive Spreadsheet Data Grid */}
      <SpreadsheetGrid
        listings={filteredListings}
        selectedSkills={selectedSkills}
        onOpenColdMail={setColdMailListing}
        onOpenDirectApply={setDirectApplyListing}
      />

      {/* Cold Mail Drawer */}
      <ColdMailDrawer
        listing={coldMailListing}
        onClose={() => setColdMailListing(null)}
      />

      {/* Direct Apply Portal Modal */}
      <DirectApplyModal
        listing={directApplyListing}
        onClose={() => setDirectApplyListing(null)}
      />
    </div>
  );
};

export default App;
