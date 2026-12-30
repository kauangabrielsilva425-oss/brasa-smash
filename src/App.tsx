import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveStageSection } from './components/InteractiveStageSection';
import { BurgerAnatomySection } from './components/BurgerAnatomySection';
import { ScrollManifestoSection } from './components/ScrollManifestoSection';
import { LineupSection } from './components/LineupSection';
import { Footer } from './components/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { siteConfig } from './config/siteConfig';
import type { PresetId } from './types/site';

export function App() {
  const [activePreset, setActivePreset] = useState<PresetId>(siteConfig.activePreset);
  useSmoothScroll();

  useEffect(() => {
    document.documentElement.dataset.preset = activePreset;
  }, [activePreset]);

  return (
    <>
      <Navbar
        brandName={siteConfig.brand.name}
        brandSuffix={siteConfig.brand.suffix}
        items={siteConfig.navigation.items}
        cta={siteConfig.navigation.cta}
        activePreset={activePreset}
        showPresetSwitcher={siteConfig.showPresetSwitcher}
        onSelectPreset={setActivePreset}
      />

      <main>
        <HeroSection hero={siteConfig.hero} />
        <InteractiveStageSection section={siteConfig.interactiveStage} />
        <BurgerAnatomySection layers={siteConfig.layers} />
        <ScrollManifestoSection manifesto={siteConfig.manifesto} />
        <LineupSection burgers={siteConfig.lineup} />
      </main>

      <Footer
        brandName={siteConfig.brand.name}
        brandSuffix={siteConfig.brand.suffix}
        note={siteConfig.footer.note}
        links={siteConfig.footer.links}
      />
    </>
  );
}
