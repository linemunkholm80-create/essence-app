// Essence knowledge, written in our own words. Based on the seven essences
// (Dramatic, Romantic, Classic, Natural, High-Spirited, Youthful, Angelic).
// Note: idea `cat` values are internal keys (Danish) used by the app's category filter.
window.ESSENCES = {
  order: ['classic', 'romantic', 'dramatic', 'natural', 'hs', 'youthful', 'angelic'],
  list: {
    dramatic: {
      name: 'Dramatic', color: '#2F3E5C',
      core: 'Wants to make an impression. Extends the line, leans artistic, contemporary and a little costume-like.',
      shapes: 'Large shapes, long lines, defined shoulders, sharp angles, oversized.',
      fabrics: 'Shine, patent, glossy leather, metallics, unusual fabrics.',
      prints: 'Large, abstract, contemporary patterns. Contrast through shape and shine.',
      accessories: 'Large sculptural jewellery and bags. One big statement rather than many small ones.',
      words: ['theatrical', 'bold', 'avant-garde', 'Hollywood', 'sculptural'],
      physical: 'Strong cheekbones, angular features, long or slightly convex nose, often tall and slim, strong contrast.',
      avoidIf0: 'The oversized and the very shiny are not part of your expression, so they can end up wearing you.',
      ideas: [
        { cat: 'Jakke', q: 'blazer with strong shoulders' }, { cat: 'Jakke', q: 'long sharp-lined coat' },
        { cat: 'Overdel', q: 'shoulder pad top' }, { cat: 'Overdel', q: 'satin top asymmetric neckline' },
        { cat: 'Kjole', q: 'long dress sculptural shoulder' }, { cat: 'Kjole', q: 'metallic dress' },
        { cat: 'Underdel', q: 'wide leg high waist trousers' }, { cat: 'Underdel', q: 'long metallic pleated skirt' },
        { cat: 'Sko', q: 'pointed patent pumps' }, { cat: 'Taske', q: 'large sculptural clutch' },
        { cat: 'Smykke', q: 'large sculptural earrings' }, { cat: 'Tilbehør', q: 'wide belt statement buckle' }
      ]
    },
    romantic: {
      name: 'Romantic', color: '#B08F8A',
      core: 'Sensual and magnetic. The most glamorous expression, all about fabric you want to touch.',
      shapes: 'Soft, body-skimming or flowing shapes, drape, wrap, gathering, gently over-scaled curves.',
      fabrics: 'Velvet, silk, satin, fine knits, fur, suede, lace (rich, not fragile).',
      prints: 'Medium to large rounded florals such as roses. Lovely when woven tone-on-tone.',
      accessories: 'Rounded traditional jewellery with a glow, pearls. Scent, make-up and jewellery are part of it.',
      words: ['sensual', 'diva', 'opera', 'Paris', 'Venice'],
      physical: 'Built-in attractiveness, large eyes, abundant hair, soft curves, creamy skin.',
      avoidIf0: 'Heavy drape and very sensual fabrics are not part of your expression, so in large amounts they may not feel like you.',
      ideas: [
        { cat: 'Overdel', q: 'silk cowl neck blouse' }, { cat: 'Overdel', q: 'satin wrap top' },
        { cat: 'Overdel', q: 'fine knit v-neck' }, { cat: 'Jakke', q: 'velvet jacket' },
        { cat: 'Jakke', q: 'faux fur coat' }, { cat: 'Kjole', q: 'jersey wrap dress' },
        { cat: 'Kjole', q: 'velvet dress ruched waist' }, { cat: 'Underdel', q: 'satin midi skirt' },
        { cat: 'Sko', q: 'suede pumps' }, { cat: 'Sko', q: 'velvet ballet flats' },
        { cat: 'Taske', q: 'velvet bag' }, { cat: 'Smykke', q: 'pearl earrings' }
      ]
    },
    classic: {
      name: 'Classic', color: '#C9A57E',
      core: 'The organiser who wants to get it right. Timeless, tailored and the most formal expression.',
      shapes: 'Symmetry, medium scale, good fit, pressed. Collars, turtlenecks, blouses tucked in, knee length or longer.',
      fabrics: 'Smooth, refined quality fabrics in traditional construction. No crinkled textures.',
      prints: 'Traditional patterns: houndstooth, pinstripe, check, tone-on-tone paisley.',
      accessories: 'Medium-scale traditional jewellery, bags with handles, classic leather pumps.',
      words: ['elegant', 'aristocratic', 'timeless', 'London', 'quality'],
      physical: 'Oval face, even features, straight nose, measured arched brows, average height.',
      avoidIf0: 'Tailored and symmetrical head to toe is not part of your expression, so it can feel stiff on you.',
      ideas: [
        { cat: 'Jakke', q: 'tailored blazer' }, { cat: 'Jakke', q: 'trench coat' },
        { cat: 'Overdel', q: 'silk shirt' }, { cat: 'Overdel', q: 'fine knit turtleneck' },
        { cat: 'Underdel', q: 'pressed crease trousers' }, { cat: 'Underdel', q: 'knee length pencil skirt' },
        { cat: 'Kjole', q: 'knee length shirt dress' }, { cat: 'Kjole', q: 'sheath dress' },
        { cat: 'Sko', q: 'classic leather pumps' }, { cat: 'Taske', q: 'top handle bag' },
        { cat: 'Smykke', q: 'pearl necklace' }, { cat: 'Tilbehør', q: 'silk scarf' }
      ]
    },
    natural: {
      name: 'Natural', color: '#A3B09A',
      core: 'Down to earth and free. The most relaxed expression, where comfort and movement come first.',
      shapes: 'Easy, relaxed shapes, less structure, wrap skirts, cargo, sweaters.',
      fabrics: 'Matte and natural: linen, cotton, denim, raw silk, woven and coarse.',
      prints: 'Patterns from nature, leaves, animals, woven structures.',
      accessories: 'Natural materials: wood, stone, matte leather, shoulder bags, flat shoes.',
      words: ['relaxed', 'outdoors', 'open', 'free', 'sporty'],
      physical: 'Slightly broad face, straight brows, wide shoulders, sturdy build, coarse hair.',
      avoidIf0: 'The coarse, sporty and loose-fitting is not part of your expression, so it may not feel like you.',
      ideas: [
        { cat: 'Taske', q: 'matte leather shoulder bag' }, { cat: 'Tilbehør', q: 'woven scarf' },
        { cat: 'Tilbehør', q: 'matte leather belt' }, { cat: 'Smykke', q: 'natural stone necklace' },
        { cat: 'Overdel', q: 'linen shirt' }, { cat: 'Overdel', q: 'cable knit sweater' },
        { cat: 'Underdel', q: 'linen trousers' }, { cat: 'Underdel', q: 'wrap skirt' },
        { cat: 'Jakke', q: 'raw silk jacket' }, { cat: 'Sko', q: 'suede flat loafers' },
        { cat: 'Kjole', q: 'linen dress' }
      ]
    },
    hs: {
      name: 'High-Spirited', color: '#F29A85',
      core: 'The playful one. Teases fashion, mixes freely and has fun. Works like a playful Dramatic.',
      shapes: 'Very large or very small shapes, asymmetry, short lengths, crisp lines.',
      fabrics: 'Crisp, clean fabrics and sharp lines.',
      prints: 'Small repeating patterns, dots, graphics, playful motifs.',
      accessories: 'Witty, off-beat details: a fun brooch, an unexpected piece of jewellery.',
      words: ['playful', 'impish', 'spontaneous', 'staccato', 'hummingbird'],
      physical: 'Pointed mouth corners, arched pixie brows, short nose, twinkling eyes, often compact.',
      avoidIf0: 'The quirky and teasing is not part of your expression, so it may not feel like you.',
      ideas: [
        { cat: 'Smykke', q: 'quirky brooch' }, { cat: 'Smykke', q: 'asymmetric earrings' },
        { cat: 'Tilbehør', q: 'polka dot silk scarf' }, { cat: 'Tilbehør', q: 'patterned tights' },
        { cat: 'Overdel', q: 'small polka dot blouse' }, { cat: 'Sko', q: 'loafers with a playful detail' },
        { cat: 'Underdel', q: 'short skirt' }, { cat: 'Taske', q: 'small novelty shaped bag' }
      ]
    },
    youthful: {
      name: 'Youthful', color: '#F5B7B1',
      core: 'Innocent and joyful. The sweet, dainty and finely decorated.',
      shapes: 'Small, rounded shapes and sizes, lots of detail.',
      fabrics: 'Light fabrics with a fine texture.',
      prints: 'Small florals, small rounded patterns.',
      accessories: 'Small, finely decorated jewellery, bows.',
      words: ['innocent', 'fresh', 'miniature', 'village', 'delight'],
      physical: 'Innocent impression, fine light skin, often green eyes, rounded features, not tall.',
      avoidIf0: 'The sweet, small and cute (small florals, bows, tiny delicate jewellery) is not part of your expression, so it may not feel like you.',
      ideas: [
        { cat: 'Overdel', q: 'small floral blouse' }, { cat: 'Kjole', q: 'puff sleeve dress ditsy print' },
        { cat: 'Smykke', q: 'dainty pendant necklace' }, { cat: 'Tilbehør', q: 'hair bow' },
        { cat: 'Sko', q: 'bow ballet flats' }, { cat: 'Taske', q: 'small round bag' }
      ]
    },
    angelic: {
      name: 'Angelic', color: '#C9D6E3',
      core: 'Ethereal and otherworldly. The delicate, mystical and floating. Timeless and dreamlike, like legends and fairy tales, not a real historical period: Victorian detail is Youthful, Romantic or Classic, not Angelic.',
      shapes: 'Long, cascading shapes and elongated patterns.',
      fabrics: 'Very fine, fragile-looking, often sheer fabrics.',
      prints: 'Organic, ambiguous patterns.',
      accessories: 'Light, mystical jewellery: very fine chains, moon, star or water motifs.',
      words: ['ethereal', 'mystical', 'mythical', 'celestial', 'floating'],
      physical: 'Ethereal impression, pale with low contrast, oval face, long bone structure, often very tall.',
      avoidIf0: 'The fragile and sheer is not part of your expression, so it may not feel like you.',
      ideas: [
        { cat: 'Kjole', q: 'long chiffon dress' }, { cat: 'Overdel', q: 'sheer blouse' },
        { cat: 'Underdel', q: 'long tulle skirt' }, { cat: 'Smykke', q: 'long fine chain necklace' },
        { cat: 'Jakke', q: 'light kimono' }
      ]
    }
  }
};

// How much of an essence to wear, by percentage.
window.DOSAGE = [
  { min: 50, label: 'Any amount', text: 'You can wear it in any amount. If you wear it head to toe, balance it with accessories from your other essences.' },
  { min: 35, label: 'Half the body', text: 'Fabrics and textures from this essence can cover about half the body and set the frame for the whole look.' },
  { min: 20, label: 'One garment', text: 'One garment in the outfit, such as a blouse, a jacket, a skirt or a pair of trousers.' },
  { min: 15, label: 'Texture on one garment', text: 'The fabric or texture of this essence on one garment, such as a sweater or a jacket.' },
  { min: 10, label: 'One accessory', text: 'One accessory: a scarf, a piece of jewellery, a bag or a belt.' },
  { min: 1, label: 'A nuance', text: 'A nuance, as small as a shoelace: one little detail.' },
  { min: 0, label: 'Avoid', text: 'Not part of your blend.' }
];

// Self-typing: each answer gives points to essences. Our own wording.
window.ESSENCE_QUIZ = [
  { q: 'What do people usually notice about you first?', a: [
    { t: 'Something striking and bold', s: { dramatic: 3 } },
    { t: 'Something elegant and composed', s: { classic: 3 } },
    { t: 'Something sensual and alluring', s: { romantic: 3 } },
    { t: 'Something relaxed and down to earth', s: { natural: 3 } },
    { t: 'Something impish and lively', s: { hs: 3 } },
    { t: 'Something innocent and fresh', s: { youthful: 3 } },
    { t: 'Something dreamy and far away', s: { angelic: 3 } } ] },
  { q: 'Your face shape and features', a: [
    { t: 'Angular, high cheekbones', s: { dramatic: 3 } },
    { t: 'Oval and even, very symmetrical', s: { classic: 3 } },
    { t: 'Soft and full, large eyes', s: { romantic: 3 } },
    { t: 'Slightly broad, strong features', s: { natural: 3 } },
    { t: 'Small and pointed, upturned mouth corners', s: { hs: 3 } },
    { t: 'Round, with rounded brows and lips', s: { youthful: 3 } },
    { t: 'Long and fine, with low contrast', s: { angelic: 3 } } ] },
  { q: 'Your eyebrows', a: [
    { t: 'Sharp and angled', s: { dramatic: 2 } },
    { t: 'Measured arches', s: { classic: 2 } },
    { t: 'Soft and full', s: { romantic: 2 } },
    { t: 'Straight and strong', s: { natural: 2 } },
    { t: 'High-arched, pixie-like', s: { hs: 2 } },
    { t: 'Rounded', s: { youthful: 2 } },
    { t: 'Pale and barely visible', s: { angelic: 2 } } ] },
  { q: 'Your nose in profile', a: [
    { t: 'Long or slightly convex', s: { dramatic: 2 } },
    { t: 'Straight', s: { classic: 2 } },
    { t: 'Short and upturned', s: { hs: 2 } },
    { t: 'Small and round', s: { youthful: 2 } },
    { t: 'Broad or strong', s: { natural: 2 } },
    { t: 'None of these', s: {} } ] },
  { q: 'Your body', a: [
    { t: 'Tall and slim', s: { dramatic: 3 } },
    { t: 'Average height and well proportioned', s: { classic: 3 } },
    { t: 'Curvy and soft', s: { romantic: 3 } },
    { t: 'Wide shoulders, sturdy build', s: { natural: 3 } },
    { t: 'Small and compact', s: { hs: 3 } },
    { t: 'Small and rounded', s: { youthful: 3 } },
    { t: 'Very tall with long bones', s: { angelic: 3 } } ] },
  { q: 'Your colouring (skin, hair, eyes) together', a: [
    { t: 'High contrast', s: { dramatic: 2, hs: 1 } },
    { t: 'Medium contrast', s: { classic: 2 } },
    { t: 'Creamy skin, abundant hair', s: { romantic: 2 } },
    { t: 'Warm and natural', s: { natural: 2 } },
    { t: 'Light, fine skin', s: { youthful: 2 } },
    { t: 'Pale and low contrast', s: { angelic: 2 } } ] },
  { q: 'What do you get the most compliments in?', a: [
    { t: 'Big shapes, shine, statements', s: { dramatic: 3 } },
    { t: 'Tailored, polished, clean', s: { classic: 3 } },
    { t: 'Velvet, silk, drape, body-skimming', s: { romantic: 3 } },
    { t: 'Linen, knits, denim, relaxed', s: { natural: 3 } },
    { t: 'Fun details and quirky combinations', s: { hs: 3 } },
    { t: 'Small florals and fine details', s: { youthful: 3 } },
    { t: 'Light, floating, sheer fabrics', s: { angelic: 3 } } ] },
  { q: 'Which place feels most like you?', a: [
    { t: 'A Hollywood premiere', s: { dramatic: 2 } },
    { t: 'A gallery in London', s: { classic: 2 } },
    { t: 'The opera in Paris or Venice', s: { romantic: 2 } },
    { t: 'A hike in the mountains', s: { natural: 2 } },
    { t: 'A funfair on a summer night', s: { hs: 2 } },
    { t: 'An English village with flower gardens', s: { youthful: 2 } },
    { t: 'A misty beach at dawn', s: { angelic: 2 } } ] }
];

// Colour season quiz. Each answer moves temperature, value and chroma (-1..1).
window.SEASON_QUIZ = [
  { q: 'Which metal looks best against your skin?', a: [
    { t: 'Gold', d: { temp: 1 } }, { t: 'Silver', d: { temp: -1 } }, { t: 'Both equally', d: { temp: 0 } } ] },
  { q: 'What happens in the sun?', a: [
    { t: 'I turn lightly golden', d: { temp: 0.6 } }, { t: 'I go red, then brown', d: { temp: -0.3 } },
    { t: 'I burn easily and hardly tan', d: { temp: -0.4, value: 0.4 } }, { t: 'I tan dark quickly', d: { value: -0.6 } } ] },
  { q: 'How light is your natural hair colour?', a: [
    { t: 'Light blonde', d: { value: 1 } }, { t: 'Dark blonde or light brown', d: { value: 0.3 } },
    { t: 'Medium brown', d: { value: -0.3 } }, { t: 'Dark brown or black', d: { value: -1 } }, { t: 'Red', d: { temp: 1 } } ] },
  { q: 'Your eyes', a: [
    { t: 'Clear and bright, with strong contrast to the white', d: { chroma: 1 } },
    { t: 'Soft and greyed, blended colours', d: { chroma: -1 } },
    { t: 'Light and gentle', d: { value: 0.6 } }, { t: 'Dark and deep', d: { value: -0.8 } } ] },
  { q: 'How do you look in a very clear colour (fuchsia, bright royal blue)?', a: [
    { t: 'I light up', d: { chroma: 1 } }, { t: 'The colour takes over', d: { chroma: -1 } }, { t: 'It is fine', d: { chroma: 0 } } ] },
  { q: 'How do you look in jet black near your face?', a: [
    { t: 'Strong and good', d: { value: -0.6, chroma: 0.5 } }, { t: 'Tired and harsh', d: { value: 0.6, chroma: -0.3 } } ] },
  { q: 'And in dusty, greyed colours (sage, grey mauve)?', a: [
    { t: 'Harmonious and elegant', d: { chroma: -1 } }, { t: 'Grey and dull', d: { chroma: 0.8 } } ] },
  { q: 'And in white versus cream?', a: [
    { t: 'Pure white is best', d: { temp: -0.6, chroma: 0.4 } }, { t: 'Cream is best', d: { temp: 0.6 } }, { t: 'Not sure', d: {} } ] }
];

// What to avoid. `none` applies when the essence is 0 % of your blend,
// `overdo` when it is a small part (under 20 %) and easy to overuse.
window.ESSENCE_AVOID = {
  dramatic: {
    none: {
      shapes: 'Exaggerated, oversized or very long lines, strong shoulder pads, sharp asymmetric cuts, capes.',
      fabrics: 'High shine, patent, metallic lamé, stiff unusual fabrics that hold a sculptural shape.',
      prints: 'Big abstract or graphic prints, animal print in large scale.',
      accessories: 'Oversized cuffs, statement necklaces, huge earrings, very large structured bags.',
      examples: ['oversized blazer with sharp shoulders', 'metallic maxi skirt', 'large abstract print dress', 'chunky sculptural cuff']
    },
    overdo: 'Keep the drama to one piece. A strong shoulder AND shine AND big jewellery at once tips into costume.'
  },
  romantic: {
    none: {
      shapes: 'Heavy draping, deep wrap fronts, body-hugging ruching, cascading ruffles.',
      fabrics: 'Lots of velvet, satin, fur or lace together, very sensual or clingy fabrics.',
      prints: 'Large lush roses and full-blown florals.',
      accessories: 'Rounded glowing jewellery in quantity, ornate pearls, dark suede and velvet shoes.',
      examples: ['ruched velvet bodycon dress', 'lace and satin set', 'large rose print wrap dress']
    },
    overdo: 'One romantic piece is enough. Velvet top plus satin skirt plus lace detail becomes a costume.'
  },
  classic: {
    none: {
      shapes: 'Strict symmetry, matching suits, buttoned-up and tucked-in from head to toe.',
      fabrics: 'Very smooth, pressed, conservative fabrics as the whole look.',
      prints: 'Houndstooth, pinstripe, traditional check as the main statement.',
      accessories: 'Matching sets of pearls, ladylike handbags, everything coordinated.',
      examples: ['matching skirt suit', 'twinset with pearls', 'pinstripe trouser suit']
    },
    overdo: 'Fully tailored and matching from top to toe looks stiff and older. Break it with one piece from another essence.'
  },
  natural: {
    none: {
      shapes: 'Loose, slouchy, boxy and unstructured shapes, cargo and utility details.',
      fabrics: 'Coarse, crinkled and rustic fabrics, heavy knits, washed denim, fleece.',
      prints: 'Leaf, animal and outdoorsy prints, tie-dye, rustic plaid.',
      accessories: 'Wooden or stone jewellery, sporty bags, hiking shoes, trainers as the focus.',
      examples: ['oversized fleece', 'cargo trousers', 'chunky wooden necklace', 'crinkled linen set']
    },
    overdo: 'Keep it to the accessory: a matte leather bag or a woven scarf, not loose shapes in the clothes themselves.'
  },
  hs: {
    none: {
      shapes: 'Very short lengths, cropped and boxy, quirky asymmetry, mini anything.',
      fabrics: 'Crisp playful fabrics in novelty finishes.',
      prints: 'Small repeating novelty prints, polka dots, graphic tees, cartoon motifs.',
      accessories: 'Joke or novelty jewellery, witty accessories, eclectic mixing of styles.',
      examples: ['novelty print shirt', 'graphic slogan tee', 'novelty motif brooch set', 'mini skirt with patterned tights']
    },
    overdo: 'A nuance only: one off-beat brooch or one playful detail. More than that turns quirky.'
  },
  youthful: {
    none: {
      shapes: 'Small, rounded, sweet shapes: puff sleeves with lots of detail, peter pan collars, babydoll.',
      fabrics: 'Light, fine, delicate fabrics with tiny textures.',
      prints: 'Small ditsy florals, tiny hearts, gingham, small rounded patterns.',
      accessories: 'Bows, tiny dainty jewellery, small round bags, cute hair clips.',
      examples: ['ditsy floral dress', 'peter pan collar blouse', 'bow hair clip', 'tiny pendant necklace']
    },
    overdo: 'Keep cute details to one small touch. Several sweet details at once make the look girlish.'
  },
  angelic: {
    none: {
      shapes: 'Long floating, cascading shapes that seem weightless.',
      fabrics: 'Sheer, gauzy, fragile-looking fabrics: chiffon, tulle, organza, fine transparent layers.',
      prints: 'Wispy, ambiguous, organic prints, watercolour washes.',
      accessories: 'Fine mystical jewellery, very delicate chains, celestial motifs.',
      examples: ['sheer chiffon blouse', 'long tulle skirt', 'floaty maxi dress', 'fine celestial necklace']
    },
    overdo: 'A single sheer or floating element is plenty. Layering several reads as costume.'
  }
};

// General rules that apply to everyone.
window.GENERAL_AVOID = [
  'Three or more decorative details on one garment (ruffles, bows, buttons, embroidery) is too much. Keep to one or two.',
  'Do not let one essence take over the whole outfit unless it is 50 % or more of your blend.',
  'If you cannot point to your main essences in the outfit, or the rest is not calm, simplify.',
  'Your colour season decides the colours near your face. Your essences decide shape, fabric and pattern. Do not let an essence pull you into colours outside your season near the face.'
];

// An essence does not have to be a whole garment. It can live only in the cut
// or only in the fabric (or pattern) of a piece. Words used to build mixed pieces.
window.ESSENCE_PARTS = {
  classic:  { cut: ['tailored', 'straight-cut', 'pressed'], fabric: ['fine wool', 'silk twill', 'wool crepe'], print: ['houndstooth', 'pinstripe'] },
  romantic: { cut: ['wrap', 'draped', 'ruched'], fabric: ['velvet', 'silk satin', 'lace', 'cashmere'], print: ['tone-on-tone rose jacquard'] },
  dramatic: { cut: ['strong-shoulder', 'long-line', 'oversized'], fabric: ['patent', 'metallic', 'glossy leather'], print: ['large abstract print'] },
  natural:  { cut: ['relaxed', 'easy'], fabric: ['linen', 'raw silk', 'suede', 'denim'], print: ['woven texture'] },
  hs:       { cut: ['cropped', 'asymmetric'], fabric: ['crisp poplin'], print: ['small dot print'] },
  youthful: { cut: ['puff sleeve', 'babydoll'], fabric: ['fine cotton lawn'], print: ['ditsy floral'] },
  angelic:  { cut: ['floating', 'cascading'], fabric: ['chiffon', 'organza'], print: ['watercolour print'] }
};
window.GARMENT_NOUN = { Jakke: 'jacket', Overdel: 'blouse', Underdel: 'skirt', Kjole: 'dress', Sko: 'pumps', Taske: 'bag' };

// Style directions a user can say she loves. Used to match muses on the look
// she wants, independent of essence percentages.
window.STYLE_WISHES = [
  { id: 'old-hollywood', d: 'bias-cut gowns, satin, fur stoles, wide-leg trousers, waved hair', name: 'Old Hollywood', kw: ['1930s', '1940s', '1950s', 'hollywood', 'film noir', 'stole', 'bias-cut', 'starlet'] },
  { id: 'parisian', d: 'trench coat, Breton top, straight jeans, ballet flats, a silk scarf', name: 'Parisian chic', kw: ['paris', 'french', 'trench', 'ysl', 'breton', 'chic', 'chignon', 'nouvelle vague'] },
  { id: 'minimal', d: 'clean lines, one or two colours, no prints, simple tailoring', name: 'Minimal', kw: ['minimal', 'clean', 'simple', 'column', 'slip dress', 'monochrome', 'understated', 'tonal'] },
  { id: 'quiet-luxury', d: 'cashmere knits, camel coat, tailored trousers, no logos', name: 'Quiet luxury', kw: ['cashmere', 'camel', 'tailored', 'discreet', 'quality', 'cream', 'luxury', 'coat'] },
  { id: 'romantic', d: 'silk blouses, velvet, lace, wrap dresses, soft drape', name: 'Romantic', kw: ['velvet', 'silk', 'lace', 'floral', 'rose', 'ruffle', 'draped', 'soft'] },
  { id: 'power', d: 'trouser suits, sharp blazers, pencil skirts, strong shoulders', name: 'Power dressing', kw: ['suit', 'blazer', 'structured', 'shoulder', 'power', 'sharp', 'pencil skirt', 'trouser suit'] },
  { id: 'sixties', d: 'shift dresses, A-line minis, boxy jackets, low block heels', name: '1960s', kw: ['1960s', 'mod', 'shift dress', 'mini', 'pillbox', 'beehive', 'a-line'] },
  { id: 'seventies', d: 'flared trousers, suede, long boho dresses, wide collars', name: '1970s', kw: ['1970s', 'flared', 'boho', 'suede', 'peasant', 'wide collar', 'halter'] },
  { id: 'nineties', d: 'slip dresses, straight jeans, simple tanks, a leather jacket', name: '1990s', kw: ['1990s', 'slip dress', 'minimal', 'grunge', 'leather jacket', 'denim'] },
  { id: 'bohemian', d: 'flowing maxi dresses, embroidery, fringe, layered jewellery', name: 'Bohemian', kw: ['boho', 'linen', 'flowing', 'peasant', 'fringe', 'embroidered', 'maxi'] },
  { id: 'preppy', d: 'blazers, pleated skirts, cable knits, loafers, crisp shirts', name: 'Preppy', kw: ['preppy', 'headband', 'collar', 'pleated', 'cardigan', 'blazer', 'tights', 'plaid'] },
  { id: 'regal', d: 'coat dresses, gloves, pearls, structured hats, tailored coats', name: 'Regal', kw: ['royal', 'princess', 'regal', 'coat dress', 'tiara', 'pearls', 'gloves', 'hat'] },
  { id: 'edgy', d: 'leather jackets, black, boots, sharp cuts, hardware', name: 'Edgy', kw: ['leather', 'black', 'edgy', 'rock', 'biker', 'boots', 'tuxedo'] },
  { id: 'ethereal', d: 'chiffon, sheer layers, floaty dresses, delicate silver', name: 'Ethereal', kw: ['chiffon', 'tulle', 'sheer', 'floaty', 'gauzy', 'silver', 'cape', 'elven'] },
  { id: 'period', d: 'empire waists, corset lines, high collars, long gloves', name: 'Period drama', kw: ['regency', 'victorian', 'edwardian', 'empire', 'corset', 'bonnet', '18', 'gilded'] },
  { id: 'adventure', d: 'safari jackets, khaki, linen shirts, boots, utility pockets', name: 'Safari & adventure', kw: ['safari', 'khaki', 'linen', 'boots', 'desert', 'utility', 'explorer'] }
];
