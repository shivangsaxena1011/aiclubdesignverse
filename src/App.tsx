import { useMemo, useState } from 'react';
import {
  Destination,
  DestinationCategory,
  DESTINATIONS,
  TravelStory,
} from './data/wanderlyData';
import { useRevealObserver } from './hooks/useRevealObserver';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationsSection } from './components/DestinationsSection';
import { UnexpectedDestinationSection } from './components/UnexpectedDestinationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { StoriesSection } from './components/StoriesSection';
import { AboutSection } from './components/AboutSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { DestinationModal } from './components/DestinationModal';
import { StoryModal } from './components/StoryModal';
import { EscapePlannerModal } from './components/EscapePlannerModal';

export function App() {
  const [activeCategory, setActiveCategory] = useState<
    DestinationCategory | 'All'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [selectedStory, setSelectedStory] = useState<TravelStory | null>(null);
  const [plannerState, setPlannerState] = useState<{
    open: boolean;
    themeId?: string;
  }>({ open: false });

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesCategory =
        activeCategory === 'All' || dest.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        dest.name.toLowerCase().includes(query) ||
        dest.country.toLowerCase().includes(query) ||
        dest.category.toLowerCase().includes(query) ||
        dest.experience.toLowerCase().includes(query) ||
        dest.regionLabel.toLowerCase().includes(query) ||
        dest.description.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  useRevealObserver(`${activeCategory}-${filteredDestinations.length}`);

  const handleFilterAndScrollToDestinations = (
    category: DestinationCategory
  ) => {
    setActiveCategory(category);
    setSearchQuery('');
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView();
    }
  };

  const openPlanner = (themeId?: string) => {
    setPlannerState({ open: true, themeId });
  };

  return (
    <div className="min-h-dvh bg-ivory text-charcoal">
      <ScrollProgress />

      <a
        href="#main-content"
        className="skip-link visually-hidden fixed left-4 top-4 z-50 bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-lg"
      >
        Skip to content
      </a>

      <Navbar onOpenPlanner={() => openPlanner()} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection
          onOpenPlanner={() => openPlanner()}
          onInspectFeatured={() => openPlanner('chase-the-coast')}
          onSelectDestination={setSelectedDestination}
        />

        <DestinationsSection
          destinations={filteredDestinations}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectDestination={setSelectedDestination}
          totalCount={DESTINATIONS.length}
        />

        <UnexpectedDestinationSection />

        <ExperienceSection
          onExploreTheme={handleFilterAndScrollToDestinations}
        />

        <StoriesSection onSelectStory={setSelectedStory} />

        <AboutSection />

        <CtaSection onOpenPlanner={() => openPlanner()} />
      </main>

      <Footer
        onSelectExperience={handleFilterAndScrollToDestinations}
        onOpenPlanner={() => openPlanner()}
      />

      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onExploreCategory={handleFilterAndScrollToDestinations}
        onOpenStory={setSelectedStory}
      />

      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onSelectDestination={setSelectedDestination}
      />

      <EscapePlannerModal
        isOpen={plannerState.open}
        initialThemeId={plannerState.themeId}
        onClose={() => setPlannerState({ open: false })}
        onSelectDestination={setSelectedDestination}
      />
    </div>
  );
}

export default App;
