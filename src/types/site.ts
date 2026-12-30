export type PresetId = 'brasa' | 'aduana' | 'noturno' | 'pomar';

export interface PresetMeta {
  id: PresetId;
  label: string;
  swatch: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroPillar {
  label: string;
  detail: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface LedgerRow {
  code: string;
  meta: string;
  title: string;
  subtitle: string;
  tag: string;
  value: string;
  imageUrl: string;
  imageAlt: string;
  ingredients: string[];
}

export interface ManifestoStat {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface BurgerLayerInfo {
  id: string;
  label: string;
  price: string;
  weight: string;
  title: string;
  detail: string;
  imageUrl: string;
  imageAlt: string;
  ingredients: string[];
  layerCuts: number[];
  topPercent: number;
}

export interface LineupBurger {
  id: string;
  tag: string;
  name: string;
  price: string;
  weight: string;
  profile: string;
  description: string;
  ingredients: string[];
  xPercent: number;
  yPercent: number;
}

export interface SiteConfig {
  activePreset: PresetId;
  showPresetSwitcher: boolean;
  brand: {
    name: string;
    suffix: string;
    tagline: string;
  };
  navigation: {
    items: NavItem[];
    cta: ActionLink;
  };
  hero: {
    eyebrow: string;
    headlineLines: string[];
    scriptWord: string;
    subcopy: string;
    primaryCta: ActionLink;
    secondaryCta: ActionLink;
    priceNoteLabel: string;
    priceNoteValue: string;
    frame: {
      imageUrl: string;
      imageAlt: string;
      secondaryImageUrl: string;
      secondaryImageAlt: string;
      badgeText: string;
      stampText: string;
      verticalLabel: string;
      captionTitle: string;
      captionSub: string;
    };
    pillars: HeroPillar[];
  };
  interactiveStage: {
    sectionTag: string;
    heading: string;
    subcopy: string;
    ledgerTitle: string;
    ledgerPeriod: string;
    ledgerRows: LedgerRow[];
  };
  manifesto: {
    tag: string;
    statementBefore: string;
    statementAfter: string;
    stats: ManifestoStat[];
    panelLabel: string;
  };
  process: {
    sectionTag: string;
    heading: string;
    subcopy: string;
    steps: ProcessStep[];
    closingNote: string;
  };
  layers: BurgerLayerInfo[];
  lineup: LineupBurger[];
  footer: {
    note: string;
    links: NavItem[];
  };
}
