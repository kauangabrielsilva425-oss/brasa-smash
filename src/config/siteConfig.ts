import type { SiteConfig } from '../types/site';

export const siteConfig: SiteConfig = {
  activePreset: 'brasa',
  showPresetSwitcher: false,

  brand: {
    name: 'BRASA',
    suffix: '.',
    tagline: 'Hamburgueria artesanal na chapa quente',
  },

  navigation: {
    items: [
      { label: 'Cardápio', href: '#estrutura' },
      { label: 'Camadas', href: '#camadas' },
      { label: 'Linha Completa', href: '#linha' },
    ],
    cta: {
      label: 'Ver cardápio',
      href: '#estrutura',
    },
  },

  hero: {
    eyebrow: 'Terça a domingo, chapa a 240 °C',
    headlineLines: ['BRASA', ''],
    scriptWord: 'smash',
    subcopy: '',
    primaryCta: {
      label: 'Ver cardápio',
      href: '#estrutura',
    },
    secondaryCta: {
      label: 'Ver camadas',
      href: '#camadas',
    },
    priceNoteLabel: 'Smash a partir de',
    priceNoteValue: 'R$ 34',
    frame: {
      imageUrl: '/images/hero-burger.jpg',
      imageAlt: 'Hambúrguer artesanal duplo com cheddar derretido, alface e tomate no pão brioche',
      secondaryImageUrl: '/images/side-fries.jpg',
      secondaryImageAlt: 'Porção de batatas rústicas douradas e crocantes',
      badgeText: 'Na brasa todo dia',
      stampText: '100% CARNE FRESCA',
      verticalLabel: '',
      captionTitle: 'Duplo Brasa da Casa',
      captionSub: '160g de blend fresco + cheddar curado',
    },
    pillars: [
      {
        label: 'Blend moído no dia',
        detail: 'Corte fresco com gordura na medida para crosta crocante.',
      },
      {
        label: 'Pão brioche selado',
        detail: 'Tostado na manteiga para segurar molho sem desmanchar.',
      },
      {
        label: 'Molhos da casa',
        detail: 'Quatro receitas próprias batidas toda tarde.',
      },
    ],
  },

  interactiveStage: {
    sectionTag: 'Cardápio da casa',
    heading: 'Poucos itens. Todos no ponto.',
    subcopy: '',
    ledgerTitle: 'Na chapa hoje',
    ledgerPeriod: 'Preços por unidade',
    ledgerRows: [
      {
        code: 'SMASH',
        meta: '160g',
        title: 'Clássico da Casa',
        subtitle: 'Dois discos de 80g, cheddar, picles da casa e molho Brasa.',
        tag: '160g',
        value: 'R$ 34',
        imageUrl: '/images/hero-burger.jpg',
        imageAlt: 'Hambúrguer Clássico da Casa com cheddar derretido, picles e molho especial',
        ingredients: [
          '2× blend bovino 80g',
          'Queijo cheddar curado',
          'Picles da casa',
          'Molho Brasa',
          'Brioche selado na manteiga',
        ],
      },
      {
        code: 'SMASH',
        meta: '160g',
        title: 'Duplo Brasa',
        subtitle: 'Blend prensado, cheddar duplo, cebola na redução e brioche.',
        tag: '160g',
        value: 'R$ 38',
        imageUrl: '/images/burger-duplo.jpg',
        imageAlt: 'Hambúrguer Duplo Brasa com duas carnes prensadas e queijo derretido',
        ingredients: [
          '2× blend prensado 80g',
          'Cheddar duplo',
          'Cebola caramelizada',
          'Pão brioche macio',
          'Toque de pimenta-do-reino',
        ],
      },
      {
        code: 'PICANTE',
        meta: '180g',
        title: 'Bacon & Mel Picante',
        subtitle: 'Bacon em tiras grossas, queijo prato, jalapeño e mel apimentado.',
        tag: '180g',
        value: 'R$ 42',
        imageUrl: '/images/burger-bacon.jpg',
        imageAlt: 'Hambúrguer Bacon e Mel Picante artesanal com queijo derretido',
        ingredients: [
          'Blend bovino 180g',
          'Bacon em tiras grossas',
          'Queijo prato derretido',
          'Jalapeño fatiado',
          'Mel apimentado da casa',
        ],
      },
      {
        code: 'RESERVA',
        meta: '180g',
        title: 'Trufado na Manteiga',
        subtitle: 'Queijo gruyère derretido, cogumelos salteados e maionese trufada.',
        tag: '180g',
        value: 'R$ 46',
        imageUrl: '/images/burger-trufado.jpg',
        imageAlt: 'Hambúrguer Trufado na Manteiga com pão brioche selado',
        ingredients: [
          'Blend reserva 180g',
          'Queijo gruyère derretido',
          'Cogumelos salteados',
          'Maionese trufada',
          'Brioche na manteiga clarificada',
        ],
      },
    ],
  },

  manifesto: {
    tag: 'A casa',
    statementBefore: 'Hambúrguer sério',
    statementAfter:
      'não precisa de dez andares nem de excesso de molho. Precisa de carne fresca, chapa quente, pão que respeita a mordida e ingredientes que você reconhece pelo sabor.',
    stats: [
      { target: 160, suffix: 'g', label: 'Blend fresco por burger' },
      { target: 4, label: 'Molhos feitos na casa' },
      { target: 100, suffix: '%', label: 'Montado na hora' },
    ],
    panelLabel: 'Chapa a 240 °C — crosta de verdade',
  },

  process: {
    sectionTag: 'Do corte à mesa',
    heading: 'Como cada burger sai quente.',
    subcopy: '',
    steps: [],
    closingNote: '',
  },

  layers: [
    {
      id: 'brioche',
      label: 'Brioche',
      title: 'Pão selado na manteiga',
      detail:
        'Fermentação lenta de 24h com casca fina e miolo elástico. Tostado direto na chapa para segurar molho e calor sem desmanchar.',
      topPercent: 18,
    },
    {
      id: 'molho',
      label: 'Molho da Casa',
      title: 'Emulsão fresca com páprica',
      detail:
        'Base cremosa batida toda tarde com alho assado, páprica defumada, picles picado e um toque cítrico que corta a gordura.',
      topPercent: 40,
    },
    {
      id: 'smash',
      label: 'Duplo Smash',
      title: 'Carne prensada a 240 °C',
      detail:
        'Dois discos de 80g moídos no dia e prensados com espátula pesada para criar crosta dourada por fora e suculência no centro.',
      topPercent: 64,
    },
    {
      id: 'picles',
      label: 'Picles & Cebola',
      title: 'Acidez e crocância na base',
      detail:
        'Pepino fatiado em conserva da casa e anéis finos de cebola roxa para equilibrar cada mordida com frescor.',
      topPercent: 84,
    },
  ],

  lineup: [
    {
      id: 'classico',
      tag: 'CLÁSSICO',
      name: 'Clássico da Casa',
      price: 'R$ 34',
      weight: '160g',
      profile: 'Equilibrado',
      description:
        'O smash que define a cozinha: carne bem selada, cheddar cremoso derretido sobre o disco quente e o contraste direto de picles e molho.',
      ingredients: ['2× blend bovino 80g', 'Cheddar curado', 'Picles da casa', 'Molho Brasa', 'Brioche selado'],
      xPercent: 9.93,
      yPercent: 47.9,
    },
    {
      id: 'bacon',
      tag: 'BACON',
      name: 'Bacon Defumado',
      price: 'R$ 40',
      weight: '180g',
      profile: 'Defumado',
      description:
        'Fitas grossas de bacon crocante preparadas em baixa temperatura antes de entrar na chapa, combinadas com queijo prato e cebola na redução.',
      ingredients: ['Blend bovino 180g', 'Bacon artesanal grosso', 'Queijo prato', 'Cebola caramelizada', 'Maionese defumada'],
      xPercent: 26.8,
      yPercent: 42.1,
    },
    {
      id: 'trufado',
      tag: 'TRUFADO',
      name: 'Trufado Reserva',
      price: 'R$ 46',
      weight: '180g',
      profile: 'Intenso',
      description:
        'Queijo gruyère derretido em abafador, cogumelos salteados na manteiga de ervas e emulsão trufada suave para não mascarar a carne.',
      ingredients: ['Blend reserva 180g', 'Queijo gruyère', 'Cogumelos salteados', 'Maionese trufada', 'Brioche na manteiga'],
      xPercent: 41.74,
      yPercent: 49.5,
    },
    {
      id: 'chicken',
      tag: 'CHICKEN',
      name: 'Frango Crocante',
      price: 'R$ 36',
      weight: '170g',
      profile: 'Crocante',
      description:
        'Sobrecoxa marinada por 12h, empanada na hora em crosta leve e finalizada com slaw cítrico de repolho roxo e picles.',
      ingredients: ['Sobrecoxa empanada 170g', 'Slaw cítrico', 'Picles crocante', 'Aioli de alho assado', 'Brioche tostado'],
      xPercent: 56.8,
      yPercent: 32.1,
    },
    {
      id: 'fire',
      tag: 'FIRE',
      name: 'Fire Jalapeño',
      price: 'R$ 42',
      weight: '180g',
      profile: 'Picante',
      description:
        'Calor limpo e viciante: jalapeños fatiados, queijo derretido, mel apimentado da casa e crosta intensa de pimenta-do-reino moída na hora.',
      ingredients: ['Blend bovino 180g', 'Jalapeño fatiado', 'Mel apimentado', 'Queijo cheddar', 'Cebola crispy'],
      xPercent: 72.0,
      yPercent: 50.9,
    },
    {
      id: 'garden',
      tag: 'GARDEN',
      name: 'Garden da Horta',
      price: 'R$ 35',
      weight: '160g',
      profile: 'Vegetariano',
      description:
        'Disco artesanal de cogumelos grelhados com grão-de-bico e ervas frescas, selado na chapa com alface crocante, tomate e aioli verde.',
      ingredients: ['Burger de cogumelos 160g', 'Queijo prato', 'Alface americana', 'Tomate italiano', 'Aioli de ervas'],
      xPercent: 89.17,
      yPercent: 39.6,
    },
  ],

  footer: {
    note: 'BRASA. — Hamburgueria Artesanal · Projeto demonstrativo',
    links: [
      { label: 'Topo', href: '#topo' },
      { label: 'Cardápio', href: '#estrutura' },
      { label: 'Camadas', href: '#camadas' },
      { label: 'Linha Completa', href: '#linha' },
    ],
  },
};
