// Men's versions of the essence knowledge, written in our own words.
// Same seven essences (Classic, Romantic, Dramatic, Natural, High-Spirited,
// Youthful, Angelic). Colour is handled by the seasons, never here.
// Note: idea `cat` values are internal keys (Danish) used by the app's category filter.
window.MEN = {

  essences: {
    classic: {
      shapes: 'Medium scale, symmetry and a clean fit. Two-button jackets, straight trousers with a pressed crease, collared shirts tucked in, nothing too slim or too loose.',
      fabrics: 'Smooth, good quality cloth in traditional weaves: worsted wool, flannel, fine cotton poplin, merino, calf leather.',
      prints: 'Traditional patterns kept in proportion: pinstripe, glen check, houndstooth, birdseye, small repp stripes on a tie.',
      accessories: 'A simple dress watch, plain cufflinks, a leather belt matched to the shoes, a leather briefcase.',
      physical: 'Even, oval face, straight medium nose, balanced proportions and medium bone structure, often of average height.',
      ideas: [
        { cat: 'Jakke', q: 'tailored wool suit' }, { cat: 'Jakke', q: 'single breasted overcoat' },
        { cat: 'Jakke', q: 'two button wool blazer' },
        { cat: 'Overdel', q: 'poplin dress shirt' }, { cat: 'Overdel', q: 'merino crew neck sweater' },
        { cat: 'Underdel', q: 'pressed wool trousers' }, { cat: 'Underdel', q: 'flannel trousers' },
        { cat: 'Sko', q: 'leather oxford shoes' }, { cat: 'Sko', q: 'penny loafers' },
        { cat: 'Taske', q: 'leather briefcase' }, { cat: 'Smykke', q: 'classic dress watch leather strap' },
        { cat: 'Tilbehør', q: 'silk repp stripe tie' }
      ]
    },
    romantic: {
      shapes: 'Soft tailoring with a gentle shoulder, an easy drape, open collars and a little looseness through the shirt. Nothing hard or boxy.',
      fabrics: 'Fabrics you want to touch: velvet, cashmere, suede, silk, soft brushed cotton, fine knits.',
      prints: 'Rich, rounded patterns used sparingly: paisley, tone-on-tone jacquard, a soft floral on a shirt or pocket square.',
      accessories: 'Warm, rounded jewellery with some weight, a silk scarf or pocket square, suede shoes, a soft leather bag.',
      physical: 'Heavy-lidded eyes, full mouth, thick or wavy hair, a soft rounded jaw and a sensual overall impression.',
      ideas: [
        { cat: 'Jakke', q: 'velvet dinner jacket' }, { cat: 'Jakke', q: 'unstructured soft shoulder blazer' },
        { cat: 'Overdel', q: 'silk shirt open collar' }, { cat: 'Overdel', q: 'cashmere v-neck sweater' },
        { cat: 'Overdel', q: 'knitted polo shirt' },
        { cat: 'Underdel', q: 'pleated drape trousers' },
        { cat: 'Sko', q: 'suede loafers' }, { cat: 'Sko', q: 'velvet slippers' },
        { cat: 'Taske', q: 'soft leather weekender' }, { cat: 'Smykke', q: 'rounded signet ring' },
        { cat: 'Tilbehør', q: 'silk paisley pocket square' }, { cat: 'Tilbehør', q: 'silk scarf' }
      ]
    },
    dramatic: {
      shapes: 'Long, sharp lines and strong shoulders. Long coats, peaked lapels, high-waisted wide trousers or very lean ones, one bold proportion that people remember.',
      fabrics: 'Glossy leather, satin lapels, sharkskin, mohair, sleek technical fabrics, anything with a crisp sheen.',
      prints: 'Large, graphic and contemporary. Bold abstract shapes, big scale stripes, or no pattern at all and pure shape.',
      accessories: 'A large architectural watch, a heavy ring, sharp sunglasses, a sleek structured bag. One strong piece rather than several.',
      physical: 'Strong cheekbones and jaw, angular features, often tall and long-limbed, intense eyes and high contrast.',
      ideas: [
        { cat: 'Jakke', q: 'long tailored overcoat' }, { cat: 'Jakke', q: 'peak lapel suit' },
        { cat: 'Jakke', q: 'leather biker jacket' },
        { cat: 'Overdel', q: 'fine knit turtleneck' }, { cat: 'Overdel', q: 'satin shirt' },
        { cat: 'Underdel', q: 'wide leg high waist trousers' },
        { cat: 'Sko', q: 'pointed chelsea boots' }, { cat: 'Sko', q: 'patent leather oxfords' },
        { cat: 'Taske', q: 'structured leather tote' }, { cat: 'Smykke', q: 'large architectural watch' },
        { cat: 'Smykke', q: 'heavy sculptural ring' }, { cat: 'Tilbehør', q: 'angular sunglasses' }
      ]
    },
    natural: {
      shapes: 'Easy, relaxed shapes with room to move. Chore jackets, overshirts, knits, chinos and jeans, unstructured blazers.',
      fabrics: 'Matte and textured: linen, denim, corduroy, tweed, waxed cotton, suede, chunky wool.',
      prints: 'Woven and outdoorsy patterns: herringbone, plaid flannel, nep tweed, texture rather than loud print.',
      accessories: 'Matte leather, canvas, a field or diver watch on a strap, a braided belt, boots that look lived in.',
      physical: 'Broad or square face, straight brows, wide shoulders, a sturdy athletic build and an open, easy manner.',
      ideas: [
        { cat: 'Jakke', q: 'waxed cotton jacket' }, { cat: 'Jakke', q: 'chore jacket' },
        { cat: 'Jakke', q: 'suede trucker jacket' },
        { cat: 'Overdel', q: 'linen shirt' }, { cat: 'Overdel', q: 'cable knit sweater' },
        { cat: 'Overdel', q: 'flannel overshirt' },
        { cat: 'Underdel', q: 'relaxed chinos' }, { cat: 'Underdel', q: 'selvedge jeans' },
        { cat: 'Sko', q: 'suede desert boots' }, { cat: 'Taske', q: 'canvas and leather bag' },
        { cat: 'Smykke', q: 'field watch canvas strap' }, { cat: 'Tilbehør', q: 'braided leather belt' }
      ]
    },
    hs: {
      shapes: 'Crisp and a little unexpected. Short jackets, cropped trousers, playful proportions, one detail that breaks the rules.',
      fabrics: 'Crisp and clean: poplin, seersucker, piqué, smooth cotton twill.',
      prints: 'Small repeating patterns and witty motifs: micro dots, tiny geometrics, novelty ties, a fun sock.',
      accessories: 'Witty details: a novelty lapel pin, unusual cufflinks, round glasses, a cap or hat worn with a wink.',
      physical: 'Twinkling eyes, arched brows, upturned mouth corners, a short nose and often a compact, quick frame.',
      ideas: [
        { cat: 'Jakke', q: 'cropped bomber jacket' }, { cat: 'Jakke', q: 'seersucker blazer' },
        { cat: 'Overdel', q: 'micro print shirt' }, { cat: 'Overdel', q: 'piqué polo shirt' },
        { cat: 'Underdel', q: 'cropped trousers' },
        { cat: 'Sko', q: 'loafers with a playful detail' }, { cat: 'Sko', q: 'retro sneakers' },
        { cat: 'Taske', q: 'small crossbody bag' }, { cat: 'Smykke', q: 'novelty cufflinks' },
        { cat: 'Smykke', q: 'enamel lapel pin' }, { cat: 'Tilbehør', q: 'patterned socks' },
        { cat: 'Tilbehør', q: 'round frame glasses' }
      ]
    },
    youthful: {
      shapes: 'Small, neat and fresh. Short jackets, slim but not tight cuts, rolled cuffs, round collars and simple easy layers.',
      fabrics: 'Light, fine fabrics: soft cotton, fine knits, chambray, light flannel.',
      prints: 'Small, cheerful patterns: gingham, small checks, little stripes, a tiny motif on a knit.',
      accessories: 'Small and light: a fine chain, a slim watch, canvas sneakers, a small backpack.',
      physical: 'A boyish, fresh face, rounded features, large open eyes, fine hair and often a slight frame.',
      ideas: [
        { cat: 'Jakke', q: 'denim jacket' }, { cat: 'Jakke', q: 'cropped harrington jacket' },
        { cat: 'Overdel', q: 'gingham shirt' }, { cat: 'Overdel', q: 'striped crew neck tee' },
        { cat: 'Overdel', q: 'fine knit cardigan' },
        { cat: 'Underdel', q: 'slim chinos rolled cuff' },
        { cat: 'Sko', q: 'canvas sneakers' }, { cat: 'Taske', q: 'small backpack' },
        { cat: 'Smykke', q: 'fine chain necklace' }, { cat: 'Smykke', q: 'slim watch small case' },
        { cat: 'Tilbehør', q: 'knitted beanie' }
      ]
    },
    angelic: {
      shapes: 'Long, fluid and unhurried. Long coats, loose high-collared shirts, soft trousers with a long line, layers that move.',
      fabrics: 'Very fine and light: silk, fine linen, gauze cotton, fine gauge knits, anything with a soft lustre.',
      prints: 'Organic, ambiguous patterns: faint washes, fine abstract lines, tone-on-tone weaves.',
      accessories: 'Fine and quiet: thin chains, a moonstone ring, a slim watch, delicate rings stacked lightly.',
      physical: 'An ethereal, otherworldly impression, a long oval face, fine features, low contrast and often a tall, slender frame.',
      ideas: [
        { cat: 'Jakke', q: 'long fluid coat' }, { cat: 'Jakke', q: 'unlined silk jacket' },
        { cat: 'Overdel', q: 'band collar silk shirt' }, { cat: 'Overdel', q: 'fine gauge knit' },
        { cat: 'Overdel', q: 'loose gauze shirt' },
        { cat: 'Underdel', q: 'fluid wide trousers' },
        { cat: 'Sko', q: 'soft leather loafers' }, { cat: 'Taske', q: 'soft leather pouch' },
        { cat: 'Smykke', q: 'moonstone ring' }, { cat: 'Smykke', q: 'long fine chain' },
        { cat: 'Tilbehør', q: 'light silk scarf' }
      ]
    }
  },

  avoid: {
    classic: {
      none: {
        shapes: 'Strict symmetry from top to toe, matching suits, everything buttoned and tucked in.',
        fabrics: 'Smooth worsted and pressed cloth as the whole look.',
        prints: 'Pinstripe, glen check or houndstooth as the main statement.',
        accessories: 'Matching tie and pocket square sets, formal briefcases, everything coordinated.',
        examples: ['pinstripe three piece suit', 'matching tie and pocket square set', 'formal oxford shoes with a business suit']
      },
      overdo: 'A full matching suit with a matching tie and square looks stiff and older. Break it with one piece from another essence.'
    },
    romantic: {
      none: {
        shapes: 'Deep open collars, soft draping shirts, very loose flowing shapes.',
        fabrics: 'Velvet, silk and suede together, very sensual or clingy fabrics.',
        prints: 'Large lush paisley and full-blown florals.',
        accessories: 'Several heavy rings, chains on show, silk scarves, velvet slippers.',
        examples: ['velvet dinner jacket', 'silk shirt open to the chest', 'large paisley print shirt']
      },
      overdo: 'One romantic piece is enough. Velvet jacket plus silk shirt plus paisley square becomes a costume.'
    },
    dramatic: {
      none: {
        shapes: 'Very long coats, sharp exaggerated shoulders, wide peaked lapels, oversized silhouettes.',
        fabrics: 'High shine, patent leather, satin, glossy sharkskin.',
        prints: 'Big graphic or abstract prints, large animal patterns.',
        accessories: 'Oversized watches, heavy rings, mirrored sunglasses, sculptural bags.',
        examples: ['long leather coat', 'shiny sharkskin suit', 'large abstract print shirt', 'oversized chunky watch']
      },
      overdo: 'Keep the drama to one piece. Strong shoulders AND shine AND heavy jewellery at once tips into costume.'
    },
    natural: {
      none: {
        shapes: 'Loose, slouchy and boxy shapes, cargo pockets, utility details everywhere.',
        fabrics: 'Coarse and rustic fabrics, heavy knits, washed denim, fleece.',
        prints: 'Rustic plaid, camouflage, outdoorsy motifs.',
        accessories: 'Hiking boots, sporty backpacks, rubber watches, rope bracelets.',
        examples: ['fleece pullover', 'cargo trousers', 'chunky hiking boots', 'oversized flannel shirt']
      },
      overdo: 'Keep it to one texture or accessory, such as suede boots or a tweed jacket, not loose shapes all over.'
    },
    hs: {
      none: {
        shapes: 'Cropped and boxy shapes, quirky asymmetry, very short trousers.',
        fabrics: 'Novelty finishes and crisp playful fabrics.',
        prints: 'Novelty prints, polka dots, cartoon motifs, slogan tees.',
        accessories: 'Joke ties, novelty socks and cufflinks, eclectic mixing of styles.',
        examples: ['novelty print shirt', 'graphic slogan tee', 'novelty tie', 'cartoon print socks']
      },
      overdo: 'A nuance only: one witty pin or one playful sock. More than that turns into a gimmick.'
    },
    youthful: {
      none: {
        shapes: 'Small, neat, boyish cuts: short jackets, round collars, shorts and rolled cuffs.',
        fabrics: 'Light, fine fabrics with tiny textures.',
        prints: 'Gingham, tiny checks, small cute motifs.',
        accessories: 'Canvas sneakers, small backpacks, beanies, tiny pendants.',
        examples: ['gingham shirt', 'school style backpack', 'cropped denim jacket', 'small motif knit sweater']
      },
      overdo: 'Keep the boyish touch to one piece. Several at once makes the look schoolboy.'
    },
    angelic: {
      none: {
        shapes: 'Long floating shapes, very loose high-collared shirts, flowing layers.',
        fabrics: 'Sheer, gauzy, fragile-looking fabrics: fine gauze, sheer silk, light voile.',
        prints: 'Wispy, ambiguous, washed-out prints.',
        accessories: 'Very fine chains, celestial motifs, delicate stacked rings.',
        examples: ['sheer gauze shirt', 'long flowing coat', 'celestial pendant', 'washed silk scarf']
      },
      overdo: 'A single floating or fine element is plenty. Layering several reads as costume.'
    }
  },

  parts: {
    classic:  { cut: ['tailored', 'straight-cut', 'pressed'], fabric: ['worsted wool', 'flannel', 'cotton poplin'], print: ['glen check', 'pinstripe'] },
    romantic: { cut: ['soft-shoulder', 'draped', 'open-collar'], fabric: ['velvet', 'cashmere', 'suede'], print: ['tone-on-tone paisley'] },
    dramatic: { cut: ['strong-shoulder', 'long-line', 'peak-lapel'], fabric: ['glossy leather', 'satin', 'mohair'], print: ['bold graphic print'] },
    natural:  { cut: ['relaxed', 'unstructured', 'easy'], fabric: ['linen', 'tweed', 'corduroy'], print: ['herringbone', 'flannel check'] },
    hs:       { cut: ['cropped', 'short-jacket', 'boxy'], fabric: ['seersucker', 'crisp poplin', 'piqué'], print: ['micro dot', 'small geometric'] },
    youthful: { cut: ['neat', 'short', 'rolled-cuff'], fabric: ['chambray', 'fine cotton', 'light flannel'], print: ['gingham', 'small check'] },
    angelic:  { cut: ['long-line', 'fluid', 'band-collar'], fabric: ['silk', 'fine linen', 'gauze cotton'], print: ['faint wash', 'fine abstract line'] }
  },

  garmentNoun: { Jakke: 'jacket', Overdel: 'shirt', Underdel: 'trousers', Sko: 'shoes', Taske: 'bag' },

  jewellery: {
    classic: {
      scale: 'Medium, balanced and understated',
      shapes: 'Traditional and clean: round dress watches, plain signet rings, oval cufflinks, a simple tie bar.',
      finish: 'Polished quality metal, nothing worn, oversized or flashy.',
      eras: ['Mid-century dress watches', 'Edwardian cufflinks', 'Timeless contemporary'],
      pieces: ['dress watch leather strap', 'plain gold signet ring', 'oval engraved cufflinks', 'simple tie bar', 'thin gold wedding band', 'mother of pearl cufflinks']
    },
    romantic: {
      scale: 'Medium to generous, rounded',
      shapes: 'Warm and tactile: rounded signet rings, carved stone rings, curb chains, cabochon cufflinks.',
      finish: 'A warm glow: softly worn gold, cabochon stones, enamel and patina.',
      eras: ['Victorian (1837-1901)', 'Georgian (1714-1837)', 'Retro 1940s'],
      pieces: ['victorian signet ring', 'cabochon cufflinks', 'gold curb chain', 'carved intaglio ring', 'antique pocket watch', 'enamel cufflinks']
    },
    dramatic: {
      scale: 'Large and architectural',
      shapes: 'Geometric and bold: square or tonneau watches, heavy rings, chunky chains, angular cufflinks.',
      finish: 'High polish, mirror shine, black against metal, strong contrast.',
      eras: ['Art Deco (1920s-30s)', 'Modernist (1960s-70s)', 'Contemporary design'],
      pieces: ['art deco square watch', 'heavy silver ring', 'chunky chain bracelet', 'onyx cufflinks', 'large chronograph watch', 'geometric lapel pin']
    },
    natural: {
      scale: 'Medium, relaxed',
      shapes: 'Organic and practical: field and diver watches, hammered bands, braided leather, carved stone.',
      finish: 'Matte, brushed or textured metal, wood, horn, leather, opaque stones.',
      eras: ['Arts and Crafts (1880-1920)', 'Scandinavian modern', 'Vintage tool watches'],
      pieces: ['vintage field watch', 'diver watch', 'hammered silver ring', 'braided leather bracelet', 'brushed silver cuff', 'carved stone ring']
    },
    hs: {
      scale: 'Small or surprisingly large, never in between',
      shapes: 'Witty and playful: figural cufflinks, animal lapel pins, unusual watch dials, charms.',
      finish: 'Crisp, bright, a little cheeky. Enamel and unexpected combinations.',
      eras: ['Figural 1950s-60s', 'Pop 1960s', 'Contemporary novelty'],
      pieces: ['novelty cufflinks', 'enamel lapel pin', 'figural animal tie bar', 'retro digital watch', 'unusual dial watch', 'bee lapel pin']
    },
    youthful: {
      scale: 'Small and light',
      shapes: 'Simple little pieces: a fine chain, a small pendant, a slim bracelet, a small round watch.',
      finish: 'Light and fresh, nothing heavy.',
      eras: ['Delicate 1950s', 'Contemporary minimal'],
      pieces: ['fine chain necklace', 'small round watch', 'thin bead bracelet', 'small pendant necklace']
    },
    angelic: {
      scale: 'Fine and elongated',
      shapes: 'Long fine chains, slim rings, crescent and star motifs, flowing organic lines.',
      finish: 'Light and luminous: moonstone, opal, pale pearl, fine silver or white gold.',
      eras: ['Art Nouveau (1890-1910)', 'Edwardian platinum'],
      pieces: ['moonstone ring', 'long fine chain', 'slim white gold watch', 'art nouveau signet ring', 'pearl stud earring']
    }
  },

  accessories: {
    classic: {
      shoes: ['leather oxford shoes', 'penny loafers', 'leather derby shoes', 'suede chelsea boots', 'leather monk strap shoes'],
      bags: ['leather briefcase', 'leather document holder', 'structured leather weekender', 'leather card holder'],
      belts: ['smooth leather dress belt', 'silk repp stripe tie', 'linen pocket square', 'wool tie', 'cashmere scarf'],
      hats: ['felt fedora', 'tortoiseshell frame glasses', 'classic aviator sunglasses', 'wool flat cap'],
      watches: ['dress watch leather strap', 'oval cufflinks', 'steel sports watch', 'simple tie bar'],
      note: 'Medium scale and polished, everything in proportion to the face and frame and nothing that calls attention to itself.'
    },
    romantic: {
      shoes: ['suede loafers', 'velvet slippers', 'soft leather chelsea boots', 'tassel loafers'],
      bags: ['soft leather weekender', 'suede tote', 'soft leather messenger bag'],
      belts: ['suede belt', 'silk paisley pocket square', 'silk scarf', 'knitted silk tie', 'cashmere scarf'],
      hats: ['soft felt hat', 'rounded frame sunglasses', 'tortoiseshell round glasses'],
      watches: ['rounded case dress watch', 'cabochon cufflinks', 'antique pocket watch', 'enamel cufflinks'],
      note: 'Rounded and tactile with a warm glow, slightly generous in scale and soft rather than shiny.'
    },
    dramatic: {
      shoes: ['pointed chelsea boots', 'patent leather oxfords', 'sleek leather boots', 'chunky sole derby shoes'],
      bags: ['structured leather tote', 'sleek leather holdall', 'geometric leather clutch'],
      belts: ['wide leather belt statement buckle', 'skinny satin tie', 'silk scarf large scale', 'long wool scarf'],
      hats: ['wide brim fedora', 'angular sunglasses', 'shield sunglasses', 'bold acetate glasses'],
      watches: ['large architectural watch', 'square art deco watch', 'onyx cufflinks', 'chunky chronograph'],
      note: 'Large, sleek and high-contrast, one strong piece with a sharp shape or a mirror finish.'
    },
    natural: {
      shoes: ['suede desert boots', 'leather work boots', 'canvas sneakers', 'boat shoes', 'leather sandals'],
      bags: ['canvas and leather bag', 'leather backpack', 'waxed canvas holdall', 'woven tote'],
      belts: ['braided leather belt', 'canvas web belt', 'wool scarf', 'knitted wool tie', 'cotton bandana'],
      hats: ['wool beanie', 'baseball cap', 'straw hat', 'acetate sunglasses'],
      watches: ['field watch canvas strap', 'diver watch', 'leather strap chronograph', 'braided leather bracelet'],
      note: 'Medium scale and matte, with textures that look better worn in than brand new.'
    },
    hs: {
      shoes: ['loafers with a playful detail', 'retro sneakers', 'two tone brogues', 'suede driving shoes'],
      bags: ['small crossbody bag', 'retro sports bag', 'compact leather bum bag'],
      belts: ['patterned socks', 'novelty tie', 'micro print bow tie', 'patterned pocket square'],
      hats: ['round frame glasses', 'small brim trilby', 'bucket hat', 'retro sunglasses'],
      watches: ['retro digital watch', 'novelty cufflinks', 'unusual dial watch', 'enamel lapel pin'],
      note: 'Crisp and witty, either quite small or a surprising large detail, always with a wink.'
    },
    youthful: {
      shoes: ['canvas sneakers', 'low top leather sneakers', 'suede loafers small', 'canvas slip ons'],
      bags: ['small backpack', 'canvas tote', 'small messenger bag'],
      belts: ['thin canvas belt', 'knitted scarf', 'skinny knit tie', 'cotton pocket square'],
      hats: ['knitted beanie', 'baseball cap', 'round sunglasses small'],
      watches: ['small round watch', 'slim watch fabric strap', 'thin bead bracelet', 'fine chain necklace'],
      note: 'Small, light and fresh, nothing heavy or serious next to a boyish face.'
    },
    angelic: {
      shoes: ['soft leather loafers', 'slim leather boots', 'unlined leather slip ons', 'fine leather sandals'],
      bags: ['soft leather pouch', 'slouchy leather tote', 'fine canvas shoulder bag'],
      belts: ['slim leather belt', 'light silk scarf', 'fine linen scarf', 'silk knit tie'],
      hats: ['thin metal frame glasses', 'pale frame sunglasses', 'soft wide brim hat'],
      watches: ['slim thin case watch', 'moonstone cufflinks', 'fine chain bracelet', 'mother of pearl dial watch'],
      note: 'Fine and luminous, with slim lines and a soft lustre rather than polish or weight.'
    }
  },

  traitText: {
    'cheek:2': 'Covered by full, soft cheeks',
    'eyes:0': 'Large, with heavy lids',
    'lips:4': 'Small and softly shaped',
    'lines:2': 'Soft, rounded build with a fuller chest and hips',
    'lines:5': 'Small and slight',
    'shoulders:3': 'Sloping and soft',
    'others:5': 'Boyish or young-looking',
    'others:4': 'Cheeky, quick or fun'
  },

  muses: [

    /* ---------- CLASSIC ---------- */
    {
      id: "roger-thornhill", name: "Roger Thornhill", kind: "film", gender: "m",
      source: "North by Northwest (1959) - Cary Grant", era: "1950s",
      essences: { classic: 55, romantic: 15, dramatic: 15, natural: 0, hs: 15, youthful: 0, angelic: 0 },
      seasons: ["soft-summer", "true-summer"],
      colors: ["#8a8d8f", "#f2f2ee", "#5b5f63", "#2b2b2b"],
      borrow: "One perfectly cut lightweight suit that survives everything. A soft grey suit, white shirt, quiet tie and polished shoes, with the ease of a man who forgets he is dressed up.",
      pieces: ["lightweight grey wool suit", "white poplin shirt", "slim silk tie", "black leather oxford shoes", "white pocket square"],
      scenes: "He wears the grey suit through most of the film, from his kidnapping at the Plaza Hotel near the start, through the crop duster attack in the Indiana fields in the middle, to the chase on Mount Rushmore at the end."
    },
    {
      id: "atticus-finch", name: "Atticus Finch", kind: "film", gender: "m",
      source: "To Kill a Mockingbird (1962) - Gregory Peck", era: "1930s",
      essences: { classic: 60, romantic: 0, dramatic: 10, natural: 25, hs: 0, youthful: 0, angelic: 5 },
      seasons: ["soft-summer", "soft-autumn"],
      colors: ["#d9d4c8", "#6d6a63", "#f4f1ea", "#3b3a36"],
      borrow: "A light three piece suit, round glasses and a watch chain. Calm, upright and modest tailoring that looks right in a courtroom and on a porch.",
      pieces: ["light three piece suit", "round wire frame glasses", "waistcoat with watch chain", "white cotton shirt", "plain knit tie"],
      scenes: "The suit and waistcoat are clearest in the long courtroom sequence in the second half, when he defends Tom Robinson. He is in shirtsleeves and waistcoat when he walks home and talks with Scout and Jem on the porch."
    },
    {
      id: "thomas-crown", name: "Thomas Crown", kind: "film", gender: "m",
      source: "The Thomas Crown Affair (1968) - Steve McQueen", era: "1960s",
      essences: { classic: 50, romantic: 15, dramatic: 25, natural: 10, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-winter", "soft-summer"],
      colors: ["#5f6368", "#2a2c30", "#efe6e4", "#8b6b4e"],
      borrow: "Close-cut three piece suits with a slim lapel, a soft shirt and a gold watch chain. The banker's uniform, worn by someone who plainly enjoys it.",
      pieces: ["slim three piece suit", "tab collar shirt", "slim knit tie", "gold pocket watch chain", "tortoiseshell sunglasses"],
      scenes: "The three piece suits are in his Boston office scenes at the start, as he plans the bank robbery. The famous chess game with Vicki in his study comes around the middle."
    },
    {
      id: "george-falconer", name: "George Falconer", kind: "film", gender: "m",
      source: "A Single Man (2009) - Colin Firth", era: "1960s",
      essences: { classic: 65, romantic: 10, dramatic: 20, natural: 0, hs: 0, youthful: 0, angelic: 5 },
      seasons: ["true-winter", "deep-winter"],
      colors: ["#1c1f24", "#f5f5f2", "#7a7d80", "#0d0d0d"],
      borrow: "A dark slim suit, crisp white shirt, narrow tie and heavy horn-rimmed glasses. Exact, controlled and immaculate, every detail in place.",
      pieces: ["slim dark wool suit", "crisp white shirt", "narrow black tie", "heavy horn rimmed glasses", "polished black oxford shoes"],
      scenes: "The dressing ritual is in the opening morning sequence, when he puts on the suit piece by piece. He wears it on campus during the day, including the lecture to his students."
    },
    {
      id: "james-bond-craig", name: "James Bond", kind: "film", gender: "m",
      source: "Casino Royale (2006) - Daniel Craig", era: "2000s",
      essences: { classic: 45, romantic: 0, dramatic: 30, natural: 25, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-winter", "true-summer"],
      colors: ["#0e0e10", "#f4f4f2", "#2f3a4a", "#a8a8a3"],
      borrow: "A sharp dinner suit with a slim bow tie, and off duty a close-fitting polo or knit. Lean, compact tailoring on an athletic build.",
      pieces: ["slim dinner suit", "black silk bow tie", "close fitting polo shirt", "steel diver watch", "slim two button suit"],
      scenes: "The dinner suit is at the poker game in Montenegro in the middle of the film, after Vesper has had it made for him. The polo shirts and swimwear are in the Bahamas section in the first act."
    },
    {
      id: "virgil-tibbs", name: "Virgil Tibbs", kind: "film", gender: "m",
      source: "In the Heat of the Night (1967) - Sidney Poitier", era: "1960s",
      essences: { classic: 60, romantic: 10, dramatic: 25, natural: 5, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["deep-winter", "deep-autumn"],
      colors: ["#2d3138", "#f2f1ec", "#5c4a3a", "#121212"],
      borrow: "A slim, pressed suit with a white shirt and narrow tie, kept immaculate through heat and hostility. Dignity through precise tailoring.",
      pieces: ["slim two button suit", "white button down shirt", "narrow tie", "black leather shoes", "slim tie bar"],
      scenes: "He is in his suit from the very start, when he is picked up waiting for a train at the small town station at night. He keeps it on as he works the murder case through the film."
    },
    {
      id: "george-clooney", name: "George Clooney", kind: "virkelighed", gender: "m",
      source: "Actor and director", era: "2000s-2020s",
      essences: { classic: 55, romantic: 20, dramatic: 10, natural: 15, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["soft-summer", "true-winter"],
      colors: ["#1f2430", "#f2f2ef", "#8d8f93", "#2b2b2b"],
      borrow: "Well cut dark suits worn with an open collar or a simple tie, and a relaxed smile. Grown-up tailoring that never looks fussy.",
      pieces: ["dark two button suit", "open collar white shirt", "classic black tuxedo", "steel dress watch", "suede loafers"],
      scenes: "Red carpets and film festivals, especially Venice, and formal events."
    },

    /* ---------- DRAMATIC ---------- */
    {
      id: "the-driver", name: "Driver", kind: "film", gender: "m",
      source: "Drive (2011) - Ryan Gosling", era: "2010s",
      essences: { dramatic: 45, romantic: 10, classic: 10, natural: 25, hs: 10, youthful: 0, angelic: 0 },
      seasons: ["light-spring", "true-spring"],
      colors: ["#e9e1c8", "#c8a35b", "#1b1b1b", "#3c4a5c"],
      borrow: "One unforgettable jacket over a simple tee and jeans. A satin bomber with an embroidered motif, leather driving gloves and a quiet face.",
      pieces: ["satin bomber jacket embroidered back", "leather driving gloves", "plain white tee", "dark slim jeans", "suede desert boots"],
      scenes: "The satin jacket with the scorpion on the back is his signature from the opening getaway drive through to the end. It shows up most clearly in the elevator scene and the later revenge scenes."
    },
    {
      id: "neo", name: "Neo", kind: "film", gender: "m",
      source: "The Matrix (1999) - Keanu Reeves", era: "1990s",
      essences: { dramatic: 65, romantic: 0, classic: 15, natural: 0, hs: 0, youthful: 0, angelic: 20 },
      seasons: ["true-winter", "deep-winter"],
      colors: ["#0a0a0a", "#1e1e1e", "#2f3a33"],
      borrow: "A long, close-cut black coat with a high collar over black from head to toe, and tiny sunglasses. The silhouette does all the work.",
      pieces: ["long black high collar coat", "slim black trousers", "small oval sunglasses", "black combat boots", "black fine knit top"],
      scenes: "The long coat look appears once he is back inside the Matrix with Morpheus' crew, and fully in the lobby shootout in the final act when he and Trinity go in to rescue Morpheus."
    },
    {
      id: "jef-costello", name: "Jef Costello", kind: "film", gender: "m",
      source: "Le Samouraï (1967) - Alain Delon", era: "1960s",
      essences: { dramatic: 50, romantic: 0, classic: 35, natural: 0, hs: 0, youthful: 0, angelic: 15 },
      seasons: ["soft-summer", "true-summer"],
      colors: ["#b4ab98", "#5d5f62", "#2b2b2b", "#efece6"],
      borrow: "A belted trench coat and a fedora with the brim tipped down. Cold, sharp and silent, a uniform that never changes.",
      pieces: ["belted trench coat", "grey felt fedora", "slim dark suit", "white leather gloves", "narrow dark tie"],
      scenes: "He puts on the trench coat and fedora in front of the mirror in his bare room in the opening minutes, and wears them through the whole film, including the nightclub killing near the start and the final scene."
    },
    {
      id: "idris-elba", name: "Idris Elba", kind: "virkelighed", gender: "m",
      source: "Actor and DJ", era: "2010s-2020s",
      essences: { dramatic: 45, romantic: 15, classic: 30, natural: 10, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["deep-autumn", "deep-winter"],
      colors: ["#121212", "#3a2a22", "#f1efe9", "#5a6470"],
      borrow: "Long overcoats and big, confident tailoring on a tall frame, often in one dark tone. Strength through scale and a clean line.",
      pieces: ["long double breasted overcoat", "dark peak lapel suit", "black roll neck", "chunky leather boots", "bold chronograph watch"],
      scenes: "Red carpets, premieres and press tours."
    },
    {
      id: "tom-ford", name: "Tom Ford", kind: "virkelighed", gender: "m",
      source: "Designer and film director", era: "2000s-2020s",
      essences: { dramatic: 50, romantic: 15, classic: 35, natural: 0, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-winter", "deep-winter"],
      colors: ["#0b0b0b", "#ffffff", "#2a2a2a", "#c8c3ba"],
      borrow: "Wide peak lapels, a shirt open a button too many, sharp sunglasses and nothing else. Severe, glossy, controlled tailoring.",
      pieces: ["wide peak lapel suit", "black velvet dinner jacket", "crisp shirt open collar", "square black sunglasses", "polished chelsea boots"],
      scenes: "His own runway bows, the Met Gala and film premieres."
    },
    {
      id: "david-bowie", name: "David Bowie", kind: "virkelighed", gender: "m",
      source: "Musician", era: "1970s-1980s",
      essences: { dramatic: 45, romantic: 10, classic: 0, natural: 0, hs: 25, youthful: 0, angelic: 20 },
      seasons: ["bright-winter", "light-summer"],
      colors: ["#f0eee8", "#0f0f0f", "#a7c7d9", "#b8292f"],
      borrow: "Wide-shouldered suits in unexpected proportions, high-waisted trousers, and one daring detail. Borrow the confidence of tailoring as performance.",
      pieces: ["wide shoulder double breasted suit", "high waist pleated trousers", "slim knit tie", "sharp collar shirt", "pointed leather boots"],
      scenes: "Stage tours and photo sessions, especially the late 1970s Thin White Duke period and the 1983 Serious Moonlight tour."
    },

    /* ---------- ROMANTIC ---------- */
    {
      id: "mr-darcy-1995", name: "Mr Darcy", kind: "film", gender: "m",
      source: "Pride and Prejudice (1995) - Colin Firth", era: "1810s",
      essences: { romantic: 45, classic: 35, dramatic: 10, natural: 10, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["deep-autumn", "true-autumn"],
      colors: ["#2b2420", "#f1ece0", "#5b3b2a", "#3f4a3c"],
      borrow: "A fitted tailcoat, a high collar, a softly tied neckcloth and riding boots, and the loose white shirt underneath. Romance carried by fit and a little undone.",
      pieces: ["fitted wool tailcoat", "loose white cotton shirt", "silk neckcloth", "leather riding boots", "fine knit waistcoat"],
      scenes: "The tailcoats are at the Meryton assembly near the start. The loose white shirt is the famous lake scene at Pemberley in the later episodes, when he dives in and then meets Elizabeth on the grounds."
    },
    {
      id: "marcello-rubini", name: "Marcello Rubini", kind: "film", gender: "m",
      source: "La Dolce Vita (1960) - Marcello Mastroianni", era: "1960s",
      essences: { romantic: 40, classic: 35, dramatic: 25, natural: 0, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-winter", "deep-winter"],
      colors: ["#121212", "#f2f1ec", "#3c3c3c", "#b8b3a8"],
      borrow: "A dark slim suit, white shirt, thin tie and dark sunglasses, worn half asleep at dawn. Elegant tailoring with a languid, sensual edge.",
      pieces: ["slim dark suit", "white poplin shirt", "thin black tie", "dark sunglasses", "black leather loafers"],
      scenes: "The dark suit is with him through the Roman nights, most famously when he wades into the Trevi Fountain after Sylvia in the first half of the film."
    },
    {
      id: "jay-gatsby-1974", name: "Jay Gatsby", kind: "film", gender: "m",
      source: "The Great Gatsby (1974) - Robert Redford", era: "1920s",
      essences: { romantic: 40, classic: 35, dramatic: 10, natural: 0, hs: 0, youthful: 0, angelic: 15 },
      seasons: ["light-spring", "light-summer"],
      colors: ["#f3ecdd", "#e8c9c3", "#d8cdb6", "#8a7a63"],
      borrow: "Pale, soft three piece suits and a wardrobe of beautiful shirts. Dreamy, light tailoring with a hint of longing.",
      pieces: ["pale linen three piece suit", "soft pink suit", "fine cotton shirts", "two tone oxford shoes", "silk tie"],
      scenes: "He throws his shirts down for Daisy when he shows her his house, after their reunion at Nick's cottage around the middle. The pink suit is in the hot day in New York, during the confrontation at the Plaza Hotel."
    },
    {
      id: "harry-styles", name: "Harry Styles", kind: "virkelighed", gender: "m",
      source: "Musician", era: "2010s-2020s",
      essences: { romantic: 35, hs: 30, dramatic: 20, youthful: 15, classic: 0, natural: 0, angelic: 0 },
      seasons: ["bright-spring", "true-spring"],
      colors: ["#e86a8b", "#f4efe2", "#2a5bd7", "#f0b43c"],
      borrow: "Soft wide trousers, a pearl necklace, a knitted vest or a frilled collar. Romantic fabrics worn with a cheeky grin.",
      pieces: ["high waist flared trousers", "pearl necklace", "knitted sweater vest", "ruffle collar shirt", "chunky loafers"],
      scenes: "Concert tours, Grammy and Met Gala appearances, and album promotion."
    },

    /* ---------- NATURAL ---------- */
    {
      id: "steve-mcqueen", name: "Steve McQueen", kind: "virkelighed", gender: "m",
      source: "Actor and racer", era: "1960s-1970s",
      essences: { natural: 50, classic: 25, dramatic: 15, hs: 10, romantic: 0, youthful: 0, angelic: 0 },
      seasons: ["soft-autumn", "true-autumn"],
      colors: ["#c9b897", "#3e4a5a", "#6b5b45", "#f0ece2"],
      borrow: "Chinos, a light zip jacket, desert boots, a shawl collar cardigan and folding sunglasses. Easy, practical clothes that look made to be lived in.",
      pieces: ["harrington jacket", "slim chinos", "suede desert boots", "shawl collar cardigan", "folding sunglasses"],
      scenes: "Off duty in Los Angeles, at motor races and on film sets."
    },
    {
      id: "denys-finch-hatton", name: "Denys Finch Hatton", kind: "film", gender: "m",
      source: "Out of Africa (1985) - Robert Redford", era: "1910s-1920s",
      essences: { natural: 55, classic: 25, romantic: 20, dramatic: 0, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-autumn", "soft-autumn"],
      colors: ["#c8b38a", "#7c6a4c", "#efe6d2", "#55603f"],
      borrow: "Safari shirts with rolled sleeves, cotton drill trousers, a leather belt and worn boots. Outdoors clothes with an old-world polish.",
      pieces: ["cotton safari shirt", "cotton drill trousers", "leather field boots", "wide leather belt", "canvas shoulder bag"],
      scenes: "The safari clothes are on the long trek with Karen in the second half of the film, including the scene where he washes her hair by the river. The flight over the plains in his biplane comes later."
    },
    {
      id: "cliff-booth", name: "Cliff Booth", kind: "film", gender: "m",
      source: "Once Upon a Time in Hollywood (2019) - Brad Pitt", era: "1960s",
      essences: { natural: 50, hs: 20, dramatic: 15, classic: 5, romantic: 10, youthful: 0, angelic: 0 },
      seasons: ["true-spring", "true-autumn"],
      colors: ["#e8c45a", "#3c5d86", "#f1ede2", "#6b4f35"],
      borrow: "A loose printed short sleeve shirt over a plain tee, worn jeans and moccasin boots. Easy, sun-baked and a little cocky.",
      pieces: ["printed camp collar shirt", "plain crew neck tee", "worn straight jeans", "moccasin boots", "aviator sunglasses"],
      scenes: "The printed shirt over the tee is his look for most of the film, including the scene where he fixes the TV antenna on Rick's roof and the drive out to Spahn Ranch."
    },
    {
      id: "paul-newman", name: "Paul Newman", kind: "virkelighed", gender: "m",
      source: "Actor and racer", era: "1960s-1980s",
      essences: { natural: 45, classic: 35, romantic: 10, hs: 10, dramatic: 0, youthful: 0, angelic: 0 },
      seasons: ["true-summer", "light-summer"],
      colors: ["#7fa3c4", "#f2efe7", "#c8b99c", "#3a4350"],
      borrow: "Button down shirts, chinos, a racing jacket and a big tool watch. Relaxed American clothes that always look clean.",
      pieces: ["oxford button down shirt", "relaxed chinos", "racing jacket", "chronograph watch", "canvas sneakers"],
      scenes: "Race tracks, family life in Connecticut and off duty on film sets."
    },
    {
      id: "tristan-ludlow", name: "Tristan Ludlow", kind: "film", gender: "m",
      source: "Legends of the Fall (1994) - Brad Pitt", era: "1910s",
      essences: { natural: 55, romantic: 30, dramatic: 15, classic: 0, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-autumn", "deep-autumn"],
      colors: ["#7a5a3a", "#c9b18a", "#3b2f25", "#efe6d6"],
      borrow: "Long hair, a heavy waxed or leather coat, rough cotton shirts and riding boots. Wild, weathered and romantic.",
      pieces: ["long leather duster coat", "rough cotton shirt", "leather riding boots", "wool vest", "wide brim felt hat"],
      scenes: "The ranch clothes are throughout the Montana scenes, from the early family years on the ranch to his return after his travels in the later part of the film."
    },
    {
      id: "tom-ripley-delon", name: "Tom Ripley", kind: "film", gender: "m",
      source: "Plein Soleil (1960) - Alain Delon", era: "1960s",
      essences: { natural: 40, romantic: 30, classic: 25, dramatic: 5, hs: 0, youthful: 0, angelic: 0 },
      seasons: ["true-summer", "light-summer"],
      colors: ["#f4f2ec", "#7fa6c8", "#d8cdb8", "#2b3a4a"],
      borrow: "Open collar cotton shirts with rolled sleeves, light trousers and loafers without socks. Mediterranean ease with a polished edge.",
      pieces: ["open collar cotton shirt", "light cotton trousers", "suede loafers", "linen jacket", "slim sunglasses"],
      scenes: "The relaxed summer clothes are on the boat trip with Philippe and Marge in the first half, and in the town scenes in Italy after he takes over Philippe's life."
    },

    /* ---------- HIGH-SPIRITED ---------- */
    {
      id: "jeff-goldblum", name: "Jeff Goldblum", kind: "virkelighed", gender: "m",
      source: "Actor and jazz pianist", era: "2010s-2020s",
      essences: { hs: 45, dramatic: 25, classic: 20, romantic: 10, natural: 0, youthful: 0, angelic: 0 },
      seasons: ["true-winter", "bright-winter"],
      colors: ["#0e0e0e", "#f3f1ec", "#8a2be2", "#e0b040"],
      borrow: "Slim tailoring in bold prints, a printed shirt under a plain suit, statement glasses and a big grin. Classic shapes used playfully.",
      pieces: ["printed silk shirt", "slim patterned suit", "thick frame glasses", "skinny trousers cropped", "chunky ring"],
      scenes: "Press tours, red carpets and his jazz club evenings."
    },
    {
      id: "max-fischer", name: "Max Fischer", kind: "film", gender: "m",
      source: "Rushmore (1998) - Jason Schwartzman", era: "1990s",
      essences: { hs: 45, classic: 25, youthful: 25, dramatic: 5, romantic: 0, natural: 0, angelic: 0 },
      seasons: ["true-autumn", "deep-autumn"],
      colors: ["#1f2a44", "#b3262c", "#2f5a3a", "#f2efe6"],
      borrow: "A school blazer with a crest worn far too seriously, a bright beret and thick glasses. The preppy uniform turned into theatre.",
      pieces: ["school blazer with crest", "red beret", "thick frame glasses", "green velvet suit", "bow tie"],
      scenes: "The crested blazer is his uniform through most of the film at Rushmore Academy, and the beret is his signature accessory. The green velvet suit is in the final scene, at the party after his play."
    },
    {
      id: "pharrell-williams", name: "Pharrell Williams", kind: "virkelighed", gender: "m",
      source: "Musician and designer", era: "2010s-2020s",
      essences: { hs: 45, dramatic: 20, natural: 15, youthful: 20, classic: 0, romantic: 0, angelic: 0 },
      seasons: ["bright-spring", "true-spring"],
      colors: ["#c8a46a", "#f4efe2", "#2e7d6b", "#e05a2b"],
      borrow: "A strange, oversized hat, shorts with a blazer, unusual glasses and pearls. Rules broken with a light touch and a smile.",
      pieces: ["oversized felt hat", "tailored shorts", "statement sunglasses", "pearl necklace", "colourful sneakers"],
      scenes: "Award shows, concerts and his own fashion shows."
    },
    {
      id: "don-lockwood", name: "Don Lockwood", kind: "film", gender: "m",
      source: "Singin' in the Rain (1952) - Gene Kelly", era: "1920s",
      essences: { hs: 40, classic: 30, natural: 15, youthful: 15, romantic: 0, dramatic: 0, angelic: 0 },
      seasons: ["true-summer", "soft-summer"],
      colors: ["#5a6472", "#e6e2da", "#2b2f36", "#9aa3ad"],
      borrow: "A belted raincoat and a fedora worn with a bounce, trousers with a sharp break and loafers made for dancing.",
      pieces: ["belted raincoat", "felt fedora", "pleated trousers", "leather loafers", "fine knit polo"],
      scenes: "The raincoat and fedora are in the title number in the middle of the film, when he dances down the street in the rain after walking Kathy home."
    },
    {
      id: "andre-3000", name: "André 3000", kind: "virkelighed", gender: "m",
      source: "Musician", era: "2000s-2020s",
      essences: { hs: 50, dramatic: 25, natural: 10, youthful: 15, classic: 0, romantic: 0, angelic: 0 },
      seasons: ["bright-winter", "bright-spring"],
      colors: ["#f4efe2", "#121212", "#2a6f97", "#e3b23c"],
      borrow: "Plaid trousers, a sweater vest, a bow tie and a newsboy cap, or a jumpsuit with a joke on it. Preppy and eccentric in the same outfit.",
      pieces: ["plaid trousers", "argyle sweater vest", "bow tie", "newsboy cap", "two tone shoes"],
      scenes: "Award shows and stage appearances, especially the mid 2000s."
    },

    /* ---------- YOUTHFUL ---------- */
    {
      id: "elio-perlman", name: "Elio Perlman", kind: "film", gender: "m",
      source: "Call Me by Your Name (2017) - Timothée Chalamet", era: "1980s",
      essences: { youthful: 40, natural: 30, angelic: 15, romantic: 15, classic: 0, dramatic: 0, hs: 0 },
      seasons: ["light-spring", "light-summer"],
      colors: ["#f3eddc", "#9ec1d9", "#e6c77e", "#c9b9a1"],
      borrow: "Loose cotton shirts, striped tees, short shorts and canvas sneakers. Light summer clothes that look borrowed and a little too big.",
      pieces: ["loose cotton shirt", "striped crew neck tee", "cotton shorts", "canvas sneakers", "fine chain necklace"],
      scenes: "The loose summer clothes are throughout the stay at the family villa in northern Italy, including the bike rides into town with Oliver and the evening dance in the village square."
    },
    {
      id: "marty-mcfly", name: "Marty McFly", kind: "film", gender: "m",
      source: "Back to the Future (1985) - Michael J. Fox", era: "1980s",
      essences: { youthful: 40, natural: 30, hs: 30, classic: 0, romantic: 0, dramatic: 0, angelic: 0 },
      seasons: ["true-spring", "bright-spring"],
      colors: ["#c83a2b", "#5b7fa6", "#f1ede4", "#3a3a3a"],
      borrow: "A puffy vest over a denim jacket and a check shirt, with sneakers. Casual layers with a boyish energy.",
      pieces: ["puffer vest", "denim jacket", "check shirt", "retro sneakers", "digital watch"],
      scenes: "The vest and denim jacket look comes at the start, when he meets Doc at the mall parking lot at night, and he wears it through most of his time in 1955."
    },
    {
      id: "jack-dawson", name: "Jack Dawson", kind: "film", gender: "m",
      source: "Titanic (1997) - Leonardo DiCaprio", era: "1910s",
      essences: { youthful: 40, natural: 30, romantic: 20, angelic: 10, classic: 0, dramatic: 0, hs: 0 },
      seasons: ["soft-autumn", "true-summer"],
      colors: ["#e6dccb", "#7a6650", "#4a5664", "#f3efe6"],
      borrow: "A collarless shirt, braces, worn trousers and a canvas sketch bag. Easy, slightly too big working clothes on a boyish frame.",
      pieces: ["collarless cotton shirt", "trouser braces", "wool waistcoat", "worn leather boots", "borrowed tailcoat"],
      scenes: "The shirt and braces are his clothes from the start, when he wins the ticket at the pub in Southampton. He wears a borrowed white tie suit for the first class dinner in the middle, before the party below deck."
    },
    {
      id: "laurie-2019", name: "Laurie", kind: "film", gender: "m",
      source: "Little Women (2019) - Timothée Chalamet", era: "1860s",
      essences: { youthful: 35, romantic: 30, classic: 20, angelic: 15, natural: 0, dramatic: 0, hs: 0 },
      seasons: ["soft-summer", "soft-autumn"],
      colors: ["#8a8f8a", "#e9e3d6", "#6e5d4a", "#4c5560"],
      borrow: "Soft waistcoats, loose cravats and slightly rumpled jackets, worn with boyish charm. Period tailoring that never looks stiff.",
      pieces: ["soft wool waistcoat", "loose silk cravat", "rumpled tweed jacket", "fine cotton shirt", "leather ankle boots"],
      scenes: "He and Jo dance together outside on the porch at the New Year's party early in the film. The rumpled jackets come in the Concord scenes with the March sisters."
    },
    {
      id: "tom-holland", name: "Tom Holland", kind: "virkelighed", gender: "m",
      source: "Actor", era: "2010s-2020s",
      essences: { youthful: 40, classic: 30, hs: 20, natural: 10, romantic: 0, dramatic: 0, angelic: 0 },
      seasons: ["soft-autumn", "true-autumn"],
      colors: ["#3e4a3d", "#f0ebe1", "#6b5440", "#22262c"],
      borrow: "Neat, compact suits with a polo or knit instead of a shirt, and clean sneakers off duty. Smart, fresh and a little boyish.",
      pieces: ["compact two button suit", "knitted polo shirt", "fine knit crew neck", "clean white sneakers", "slim watch"],
      scenes: "Premieres, press tours and red carpets."
    },

    /* ---------- ANGELIC ---------- */
    {
      id: "legolas", name: "Legolas", kind: "film", gender: "m",
      source: "The Lord of the Rings (2001-2003) - Orlando Bloom", era: "Fantasy",
      essences: { angelic: 50, natural: 30, dramatic: 20, classic: 0, romantic: 0, hs: 0, youthful: 0 },
      seasons: ["soft-summer", "soft-autumn"],
      colors: ["#8b9a7b", "#c7c2ae", "#5e5a4a", "#e9e6da"],
      borrow: "Long fluid layers, soft suede and fine woven cloth, long straight hair and a long silhouette. Light and quiet as the forest.",
      pieces: ["long fine wool tunic coat", "soft suede jacket", "slim soft trousers", "soft leather boots", "fine leather bracers"],
      scenes: "He joins the Fellowship at the Council of Elrond in Rivendell in the first film, and wears his travelling clothes through the journey and the battles of the next two films."
    },
    {
      id: "damiel", name: "Damiel", kind: "film", gender: "m",
      source: "Wings of Desire (1987) - Bruno Ganz", era: "1980s",
      essences: { angelic: 50, classic: 25, dramatic: 25, natural: 0, romantic: 0, hs: 0, youthful: 0 },
      seasons: ["soft-summer", "true-summer"],
      colors: ["#3a3c40", "#7b7f84", "#d9d7d2", "#121212"],
      borrow: "A long dark overcoat, a high roll neck and hair tied back. Silent, unhurried and elegant, as if watching from above.",
      pieces: ["long dark wool overcoat", "fine roll neck", "slim dark trousers", "soft leather shoes", "fine knit scarf"],
      scenes: "The long overcoat is his angel's uniform through the black and white first part of the film, as he walks through Berlin and the State Library. After he becomes human he buys a loud jacket from a secondhand dealer."
    },
    {
      id: "louis-de-pointe-du-lac", name: "Louis", kind: "film", gender: "m",
      source: "Interview with the Vampire (1994) - Brad Pitt", era: "1790s-1870s",
      essences: { angelic: 40, romantic: 35, dramatic: 25, classic: 0, natural: 0, hs: 0, youthful: 0 },
      seasons: ["true-winter", "soft-summer"],
      colors: ["#1a1a1a", "#efece6", "#5a1a1f", "#4b4f55"],
      borrow: "Long frock coats, soft cravats and loose white shirts, with pale skin and longer hair. Melancholy, other-worldly period tailoring.",
      pieces: ["long frock coat", "loose white shirt", "silk cravat", "long brocade waistcoat", "slim leather boots"],
      scenes: "The frock coats run through the New Orleans plantation scenes in the first half, and the later Paris section with the Théâtre des Vampires."
    },
    {
      id: "edward-cullen", name: "Edward Cullen", kind: "film", gender: "m",
      source: "Twilight (2008) - Robert Pattinson", era: "2000s",
      essences: { angelic: 45, dramatic: 25, classic: 20, natural: 10, romantic: 0, hs: 0, youthful: 0 },
      seasons: ["true-summer", "soft-summer"],
      colors: ["#e8e6e1", "#4c5b6b", "#2a2c30", "#8c97a3"],
      borrow: "Pale skin, swept up hair, a long pea coat and close-fitting knits. Quiet, cool layers with an unreal stillness.",
      pieces: ["slim wool pea coat", "fine knit henley", "button down shirt open", "slim dark jeans", "leather lace up boots"],
      scenes: "The layered knits and coats are in his school scenes in Forks early on. The meadow scene where his skin shines in the sun comes in the middle of the film."
    },
    {
      id: "timothee-chalamet", name: "Timothée Chalamet", kind: "virkelighed", gender: "m",
      source: "Actor", era: "2020s",
      essences: { angelic: 35, dramatic: 25, hs: 25, youthful: 15, classic: 0, romantic: 0, natural: 0 },
      seasons: ["light-summer", "bright-winter"],
      colors: ["#f2f0ea", "#151515", "#b9c3cf", "#8b1e2f"],
      borrow: "Slender suits in fluid fabrics, a sparkle or a bare back where nobody expects it. Fine, long lines with a daring twist.",
      pieces: ["slim fluid satin suit", "sequin harness", "backless halter top", "slim leather boots", "fine silver chain"],
      scenes: "Film festival red carpets, the Oscars, the Met Gala and premieres."
    }
  ]
};
