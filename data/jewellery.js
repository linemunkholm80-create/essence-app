// Jewellery knowledge per essence, in our own words.
window.JEWELLERY = {
  dramatic: {
    scale: 'Large and sculptural',
    shapes: 'Geometric, angular, abstract and elongated shapes. Long drops, wide cuffs, bold collars.',
    finish: 'High polish, mirror shine, strong contrast between stone and metal.',
    eras: ['Art Deco (1920s-30s)', 'Retro (1940s)', 'Modernist (1960s-70s)'],
    pieces: ['art deco cocktail ring', 'wide gold cuff bracelet', 'long geometric drop earrings', 'retro 1940s gold bracelet', 'modernist statement necklace', 'large emerald cut ring']
  },
  romantic: {
    scale: 'Medium to generous, rounded',
    shapes: 'Curves, clusters, flowers, hearts, drops that move. Lockets, pendants, chandelier earrings.',
    finish: 'A warm glow: cabochons, rose cut stones, pearls, softly worn gold.',
    eras: ['Victorian (1837-1901)', 'Georgian (1714-1837)', 'Belle Epoque'],
    pieces: ['victorian locket', 'pearl drop earrings', 'rose cut diamond cluster ring', 'garnet cluster earrings', 'cabochon ring', 'antique pearl necklace']
  },
  classic: {
    scale: 'Medium, balanced and symmetrical',
    shapes: 'Traditional and refined: pearl strands, studs, signet rings, tennis bracelets, simple hoops.',
    finish: 'Polished, quality metal, well-matched stones, nothing too worn or rough.',
    eras: ['Edwardian (1901-1915)', 'Mid-century classics', 'Timeless contemporary'],
    pieces: ['pearl stud earrings', 'single strand pearl necklace', 'gold signet ring', 'edwardian diamond ring', 'classic gold bangle', 'solitaire pendant']
  },
  natural: {
    scale: 'Medium, relaxed',
    shapes: 'Organic, hand-made looking: hammered metal, carved stone, leaves, uneven links.',
    finish: 'Matte, brushed or textured metal, opaque stones, wood, horn, leather.',
    eras: ['Arts and Crafts (1880-1920)', 'Scandinavian modern', 'Bohemian 1970s'],
    pieces: ['hammered gold ring', 'carved stone pendant', 'arts and crafts silver brooch', 'brushed gold chain', 'leather cord necklace', 'georg jensen style silver']
  },
  hs: {
    scale: 'Small or surprisingly large, never in between',
    shapes: 'Witty and playful: figural brooches, animals, asymmetric pairs, odd charms.',
    finish: 'Crisp, bright, a little cheeky. Unexpected combinations.',
    eras: ['Figural 1950s-60s', 'Charm bracelets', 'Contemporary novelty'],
    pieces: ['figural animal brooch', 'mismatched earrings', 'charm bracelet', 'enamel brooch', 'whimsical cocktail ring', 'bee brooch']
  },
  youthful: {
    scale: 'Small and dainty',
    shapes: 'Little rounded motifs: tiny flowers, bows, hearts, stars, fine chains.',
    finish: 'Light and delicate, finely decorated.',
    eras: ['Victorian sweetheart pieces', 'Delicate 1950s'],
    pieces: ['tiny heart pendant', 'small flower stud earrings', 'bow brooch', 'dainty charm necklace']
  },
  angelic: {
    scale: 'Fine and elongated',
    shapes: 'Long fine chains, filigree, crescent moons, stars, organic flowing lines.',
    finish: 'Light, luminous, ethereal: moonstone, opal, pale pearls, fine silver or white gold.',
    eras: ['Art Nouveau (1890-1910)', 'Edwardian lace-like platinum'],
    pieces: ['art nouveau pendant', 'moonstone ring', 'long fine chain necklace', 'opal drop earrings', 'filigree platinum ring']
  }
};

// Gemstones with an approximate body colour, used to find stones in the user's palette.
window.GEMS = [
  { n: 'Pearl (cream)', h: '#EFE6D2' }, { n: 'Pearl (white)', h: '#F2F2EE' }, { n: 'Pearl (grey)', h: '#B9BBBE' }, { n: 'Pearl (black/Tahitian)', h: '#3A3D42' },
  { n: 'Diamond', h: '#F4F6F8' }, { n: 'Champagne diamond', h: '#E4CFA6' }, { n: 'Cognac diamond', h: '#A86A2C' },
  { n: 'Morganite', h: '#F3C7B8' }, { n: 'Rose quartz', h: '#F1C6CF' }, { n: 'Pink sapphire', h: '#E46A9A' }, { n: 'Pink tourmaline', h: '#E05D8C' },
  { n: 'Ruby', h: '#9B111E' }, { n: 'Garnet', h: '#6E1423' }, { n: 'Rhodolite garnet', h: '#A3335F' }, { n: 'Spinel (red)', h: '#C1233F' },
  { n: 'Coral', h: '#F08A72' }, { n: 'Padparadscha sapphire', h: '#F4A384' }, { n: 'Sunstone', h: '#E08A4F' }, { n: 'Carnelian', h: '#C1502E' },
  { n: 'Citrine', h: '#E8B23A' }, { n: 'Yellow sapphire', h: '#F2D04B' }, { n: 'Amber', h: '#C7801E' }, { n: 'Topaz (imperial)', h: '#E59A4B' },
  { n: 'Peridot', h: '#B4C424' }, { n: 'Chrysoprase', h: '#8FD3A0' }, { n: 'Mint garnet', h: '#B7E0C0' }, { n: 'Jade', h: '#4E9A6B' },
  { n: 'Emerald', h: '#1E7B55' }, { n: 'Tsavorite', h: '#1FA05A' }, { n: 'Green tourmaline', h: '#3F7D4E' }, { n: 'Malachite', h: '#1C6E4C' },
  { n: 'Turquoise', h: '#40C4C0' }, { n: 'Paraiba tourmaline', h: '#2ED3D8' }, { n: 'Aquamarine', h: '#A9D9E0' }, { n: 'Blue topaz', h: '#5DB3E0' },
  { n: 'Blue sapphire', h: '#1F3E8C' }, { n: 'Lapis lazuli', h: '#26408B' }, { n: 'Tanzanite', h: '#4B4BA8' }, { n: 'Iolite', h: '#5A5C9E' },
  { n: 'Amethyst', h: '#8A4FB3' }, { n: 'Lavender jade', h: '#C3A9D6' }, { n: 'Kunzite', h: '#E6B8D8' },
  { n: 'Moonstone', h: '#E3E7EA' }, { n: 'Opal (white)', h: '#EDEDEA' }, { n: 'Labradorite', h: '#6F7C80' }, { n: 'Smoky quartz', h: '#7A6252' },
  { n: 'Onyx', h: '#111111' }, { n: 'Jet', h: '#1A1A1A' }, { n: 'Hematite', h: '#4A4B4F' }, { n: 'Tiger eye', h: '#A06B26' }
];
