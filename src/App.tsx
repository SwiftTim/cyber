// App.tsx
import { Navigation } from './components/navigation/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { ThreatLandscapeSection } from './components/sections/ThreatLandscapeSection';
import { AttackCategoriesSection } from './components/sections/AttackCategoriesSection';
import { MitreExplorerSection } from './components/sections/MitreExplorerSection';
import { AttackChainSection } from './components/sections/AttackChainSection';
import { ThreatActorsSection } from './components/sections/ThreatActorsSection';
import { VulnerabilityAtlasSection } from './components/sections/VulnerabilityAtlasSection';
import { DefenseCenterSection } from './components/sections/DefenseCenterSection';
import { LearningResourcesSection, Footer } from './components/sections/LearningResourcesSection';
import { LearningPanel } from './components/shared/LearningPanel';

function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0F172A' }}>
      {/* Skip to content for accessibility */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:text-white"
        style={{ background: '#38BDF8', color: '#0F172A' }}
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="main-content">
        <HeroSection />
        <ThreatLandscapeSection />
        <AttackCategoriesSection />
        <MitreExplorerSection />
        <AttackChainSection />
        <ThreatActorsSection />
        <VulnerabilityAtlasSection />
        <DefenseCenterSection />
        <LearningResourcesSection />
      </main>

      <Footer />

      {/* Global learning panel */}
      <LearningPanel />
    </div>
  );
}

export default App;
