import type { PresetId, PresetMeta } from '../types/site';

export const PRESETS: Record<PresetId, PresetMeta> = {
  brasa: {
    id: 'brasa',
    label: 'Brasa',
    swatch: '#FF2D78',
    description: 'Vermelho editorial com tipografia creme e acento rosa vibrante',
  },
  aduana: {
    id: 'aduana',
    label: 'Aduana',
    swatch: '#FF2D78',
    description: 'Cinza claro limpo com marinho profundo e botões rosa',
  },
  noturno: {
    id: 'noturno',
    label: 'Noturno',
    swatch: '#53E8A8',
    description: 'Dark editorial com acento menta de alto contraste',
  },
  pomar: {
    id: 'pomar',
    label: 'Pomar',
    swatch: '#E5F236',
    description: 'Claro orgânico com verde floresta e destaque lima',
  },
};

export const PRESET_ORDER: PresetId[] = ['brasa', 'aduana', 'noturno', 'pomar'];
