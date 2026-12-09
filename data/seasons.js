/* 12-season colour analysis - data for the style app.
   Hex values are our own approximations, not copied from palette books. */
window.SEASONS = [
  {
    id: 'light-spring',
    name: 'Light Spring',
    da: 'Light and warm-leaning',
    family: 'spring',
    dominant: 'light',
    secondary: 'warm',
    temp: 0.4,
    value: 0.8,
    chroma: 0.3,
    contrast: 'low',
    intro: 'Light Spring is the lightest and airiest of the spring types, with a gently warm undertone and a fresh clarity. It suits you if you have light hair, light eyes and skin that looks tired and grey in heavy, dark colours. Think of sunshine on an early spring morning - light, warm and full of life.',
    neighbours: ['true-spring', 'light-summer'],
    palette: {
      neutrals: [
        { n: 'Warm cream', h: '#F3E6D0' },
        { n: 'Ivory', h: '#F4EEDF' },
        { n: 'Light camel', h: '#C9A57E' },
        { n: 'Sand', h: '#D9C6A5' },
        { n: 'Rose taupe', h: '#B08F8A' },
        { n: 'Light warm grey', h: '#CFC6B8' },
        { n: 'Soft caramel', h: '#B88B5E' }
      ],
      lights: [
        { n: 'Peach', h: '#F6C3A5' },
        { n: 'Clear mint', h: '#A7E3C8' },
        { n: 'Light aqua', h: '#A8D5D0' },
        { n: 'Pale butter yellow', h: '#F7E3A1' },
        { n: 'Powder pink', h: '#F5C9C2' },
        { n: 'Light sky blue', h: '#AFCFEA' }
      ],
      mids: [
        { n: 'Light coral', h: '#F29A85' },
        { n: 'Light turquoise', h: '#7FD1C7' },
        { n: 'Dusty rose', h: '#D4A5A5' },
        { n: 'Sage', h: '#A3B09A' },
        { n: 'Apricot', h: '#F2AE72' },
        { n: 'Clear periwinkle', h: '#9AAEE0' },
        { n: 'Light apple green', h: '#B5D98A' }
      ],
      accents: [
        { n: 'Warm coral', h: '#F07B6A' },
        { n: 'Clear turquoise', h: '#3FBFB2' },
        { n: 'Watermelon', h: '#EF6F7E' },
        { n: 'Clear yellow', h: '#F6D54A' },
        { n: 'Mid blue', h: '#6C9AD8' },
        { n: 'Light violet', h: '#B39BD9' }
      ],
      darks: [
        { n: 'Warm navy', h: '#2F3E5C' },
        { n: 'Soft charcoal', h: '#5F5F5D' },
        { n: 'Mid taupe brown', h: '#7D6A58' },
        { n: 'Dove blue', h: '#4E6C8C' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'too harsh and heavy, casts shadows on the face' },
      { n: 'Dark burgundy', h: '#5A1A26', why: 'too deep, overpowers your light features' },
      { n: 'Rust', h: '#A2471F', why: 'too dark and earthy, dulls the skin' },
      { n: 'Copper', h: '#B4652E', why: 'too heavy and brownish for a light type' },
      { n: 'Golden ochre', h: '#C08A1E', why: 'too saturated and earthy, makes the skin look sallow' },
      { n: 'Dark olive', h: '#4B4A26', why: 'gloomy and muddy close to the face' }
    ],
    metals: { best: ['light gold', 'champagne gold', 'rose gold'], ok: ['polished silver', 'white gold'], avoid: ['oxidised copper', 'dark bronze', 'blackened silver'] },
    prints: 'Choose small to medium, airy patterns with low contrast, such as delicate florals, dots and watercolour prints on a light ground - avoid large, graphic black and white patterns.',
    makeup: {
      lips: [
        { n: 'Rose coral', h: '#E8877A' },
        { n: 'Peach nude', h: '#E6A88E' },
        { n: 'Light watermelon', h: '#EC7C86' },
        { n: 'Clear salmon', h: '#F0927A' }
      ],
      blush: [
        { n: 'Peach', h: '#F4AE92' },
        { n: 'Light apricot', h: '#F2B48A' },
        { n: 'Warm pink', h: '#EDA0A0' }
      ],
      eyes: [
        { n: 'Champagne', h: '#E9D5B5' },
        { n: 'Light camel', h: '#C9A57E' },
        { n: 'Soft bronze taupe', h: '#9C7F63' },
        { n: 'Light aqua', h: '#8FCFC6' },
        { n: 'Brown liner', h: '#6B513C' }
      ],
      avoid: 'Avoid black eyeliner, dark smoky eyes and deep wine or brown lips - they take over and make the face look hard.'
    },
    black: 'Black is too heavy close to the face; wear warm navy, soft charcoal or taupe instead. Pure white can look cold and sharp, so choose ivory or warm cream.',
    tips: [
      'Keep the whole outfit in light to medium-light tones with low contrast.',
      'Use warm navy as your "black" base for jackets and trousers.',
      'Place a clear accent such as coral or turquoise close to the face.',
      'Choose light gold or champagne gold jewellery over dark metal.'
    ]
  },
  {
    id: 'true-spring',
    name: 'True Spring',
    da: 'Warm and golden',
    family: 'spring',
    dominant: 'warm',
    secondary: 'clear',
    temp: 0.9,
    value: 0.3,
    chroma: 0.6,
    contrast: 'medium',
    intro: 'True Spring is the warmest of the spring types, full of golden, fresh and cheerful colours. It suits you if you have golden skin, warm hair in gold, copper or light auburn, and clear eyes. The colours should be warm and lively, never cool or dusty.',
    neighbours: ['light-spring', 'bright-spring'],
    palette: {
      neutrals: [
        { n: 'Warm ivory', h: '#F6ECD6' },
        { n: 'Warm sand', h: '#E0C9A0' },
        { n: 'Camel', h: '#C19A6B' },
        { n: 'Golden brown', h: '#A87A4B' },
        { n: 'Milk chocolate', h: '#7A5338' },
        { n: 'Warm grey', h: '#A39888' },
        { n: 'Warm navy', h: '#2E3F66' }
      ],
      lights: [
        { n: 'Light peach', h: '#FAD0AE' },
        { n: 'Butter yellow', h: '#FBE38A' },
        { n: 'Light lime', h: '#D4E89A' },
        { n: 'Light aqua', h: '#9EE0D6' },
        { n: 'Light apricot', h: '#F9C48A' }
      ],
      mids: [
        { n: 'Coral', h: '#F2735A' },
        { n: 'Apricot', h: '#F39A4C' },
        { n: 'Apple green', h: '#8CC63F' },
        { n: 'Warm turquoise', h: '#2DB8A9' },
        { n: 'Clear mid blue', h: '#4F8FD9' },
        { n: 'Salmon', h: '#F08A6E' },
        { n: 'Warm violet', h: '#9469B8' }
      ],
      accents: [
        { n: 'Orange red', h: '#EB4A2C' },
        { n: 'Tangerine', h: '#F2801E' },
        { n: 'Sunflower yellow', h: '#F7C21B' },
        { n: 'Grass green', h: '#4FA83D' },
        { n: 'Clear turquoise', h: '#00A89D' },
        { n: 'Poppy red', h: '#E23B32' }
      ],
      darks: [
        { n: 'Warm navy', h: '#2E3F66' },
        { n: 'Dark warm brown', h: '#5A3A24' },
        { n: 'Petrol', h: '#1F5F66' },
        { n: 'Chestnut', h: '#6B3A26' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'puts out the golden glow of the skin' },
      { n: 'Cool ice grey', h: '#C9CED6', why: 'too cold, makes the skin pale and greyish' },
      { n: 'Fuchsia', h: '#C8217D', why: 'blue-toned and cool, clashes with warm skin' },
      { n: 'Burgundy', h: '#5E1A2E', why: 'too dark and cool' },
      { n: 'Cool pastel pink', h: '#EBC6D6', why: 'too cold and weak for warm features' },
      { n: 'Dusty mauve', h: '#9C7E8E', why: 'greyish and cool, drains the life from the face' }
    ],
    metals: { best: ['yellow gold', 'polished brass', 'light copper'], ok: ['rose gold', 'bronze'], avoid: ['polished silver', 'platinum', 'gunmetal'] },
    prints: 'Medium-sized, cheerful and warm patterns with medium contrast suit you, such as florals, fruit and graphic prints in warm colours on a cream or camel ground.',
    makeup: {
      lips: [
        { n: 'Coral', h: '#E8664E' },
        { n: 'Warm peach', h: '#E98F6C' },
        { n: 'Tomato red', h: '#D9442E' },
        { n: 'Golden nude', h: '#C98A65' }
      ],
      blush: [
        { n: 'Apricot', h: '#F29E70' },
        { n: 'Warm coral', h: '#EE8566' }
      ],
      eyes: [
        { n: 'Golden champagne', h: '#E8CC95' },
        { n: 'Bronze', h: '#A8743E' },
        { n: 'Warm brown', h: '#7A5338' },
        { n: 'Warm turquoise', h: '#2DB8A9' },
        { n: 'Brown liner', h: '#5A3A24' }
      ],
      avoid: 'Avoid cool pink and lilac lipsticks, grey eyeshadows and black eyeliner, which make the skin look sallow.'
    },
    black: 'Black is too harsh and cold; replace it with dark warm brown, chestnut or warm navy. Pure white should be swapped for warm ivory or cream.',
    tips: [
      'Let warmth lead - every colour should carry a golden glow.',
      'Camel and brown are your best base colours for outerwear and bags.',
      'Pair a warm neutral with one cheerful accent such as coral or turquoise.',
      'Yellow gold and brass are your most flattering metals.'
    ]
  },
  {
    id: 'bright-spring',
    name: 'Bright Spring',
    da: 'Clear and warm-leaning',
    family: 'spring',
    dominant: 'clear',
    secondary: 'warm',
    temp: 0.3,
    value: 0.2,
    chroma: 0.9,
    contrast: 'high',
    intro: 'Bright Spring has the greatest clarity of the spring types and a gently warm undertone. It suits you if there is clear contrast between your hair, skin and eyes, and your eyes are sparkling and bright. Dusty, greyish colours make you look tired, while pure, saturated colours make you glow.',
    neighbours: ['true-spring', 'bright-winter'],
    palette: {
      neutrals: [
        { n: 'Clear ivory', h: '#FAF6EC' },
        { n: 'Light camel', h: '#C8A27A' },
        { n: 'Warm mid grey', h: '#8E8A84' },
        { n: 'Golden brown', h: '#8A5A33' },
        { n: 'Charcoal', h: '#3E3E42' },
        { n: 'Clear navy', h: '#1F3A7A' }
      ],
      lights: [
        { n: 'Clear mint', h: '#9FF0D0' },
        { n: 'Clear light aqua', h: '#8FE6E8' },
        { n: 'Lemon ice', h: '#F7EE7A' },
        { n: 'Light coral', h: '#FFB3A0' },
        { n: 'Clear light pink', h: '#FFA6C1' }
      ],
      mids: [
        { n: 'Bright coral', h: '#FF6F61' },
        { n: 'Bright turquoise', h: '#00BFB3' },
        { n: 'Warm pink', h: '#F25C94' },
        { n: 'Bright royal blue', h: '#2E6BE6' },
        { n: 'Lime', h: '#A8D42F' },
        { n: 'Bright violet', h: '#8E5BD9' },
        { n: 'Mango', h: '#FFA33A' }
      ],
      accents: [
        { n: 'Bright red', h: '#E8202E' },
        { n: 'Bright orange', h: '#FF7A00' },
        { n: 'Bright green', h: '#00A651' },
        { n: 'Warm turquoise', h: '#00B5C8' },
        { n: 'Bright yellow', h: '#FFD100' },
        { n: 'Bright pink', h: '#E9277A' }
      ],
      darks: [
        { n: 'Clear navy', h: '#1F3A7A' },
        { n: 'Charcoal', h: '#3E3E42' },
        { n: 'Dark petrol', h: '#0E5A6B' },
        { n: 'Dark chocolate', h: '#4A2C1E' }
      ]
    },
    avoid: [
      { n: 'Dusty rose', h: '#C9A3A3', why: 'too greyish, dims the sparkle in your eyes' },
      { n: 'Greige', h: '#B8AE9E', why: 'muddy and flat against clear skin' },
      { n: 'Olive', h: '#707040', why: 'heavy and muted, makes the skin sallow' },
      { n: 'Dusty mauve', h: '#A08A96', why: 'too soft and grey' },
      { n: 'Khaki brown', h: '#8C7D5A', why: 'earthy and lacking clarity' },
      { n: 'Muted salmon', h: '#C99484', why: 'too weak, disappears beside your features' }
    ],
    metals: { best: ['polished yellow gold', 'polished rose gold'], ok: ['polished silver', 'white gold'], avoid: ['matte bronze', 'oxidised silver', 'antique brass'] },
    prints: 'You can wear bold, graphic patterns with high contrast and clear colours, such as large florals, stripes and colour blocking - avoid blurred, dusty prints.',
    makeup: {
      lips: [
        { n: 'Bright coral', h: '#F25A4A' },
        { n: 'Warm pink', h: '#E84C83' },
        { n: 'Bright red', h: '#D91E2E' },
        { n: 'Watermelon', h: '#F05A6E' }
      ],
      blush: [
        { n: 'Bright peach', h: '#FF9A7A' },
        { n: 'Warm pink', h: '#F27A98' }
      ],
      eyes: [
        { n: 'Light champagne', h: '#F0DDB8' },
        { n: 'Bright bronze', h: '#B07A3E' },
        { n: 'Turquoise', h: '#00A3A8' },
        { n: 'Clear navy', h: '#1F3A7A' },
        { n: 'Dark brown liner', h: '#3E2A1E' }
      ],
      avoid: 'Avoid matte, brownish nude lips and grey or dusty eyeshadows, which make the face look flat.'
    },
    black: 'Charcoal and clear navy work better than pure black, but black can be worn in small doses with a clear colour close to the face. Clear ivory or pure light white work well.',
    tips: [
      'Go for high contrast - for example clear navy with white or coral.',
      'One pure, saturated colour close to the face lifts everything.',
      'Avoid dressing entirely in neutral, dusty colours.',
      'Shiny, polished metal suits you better than matte and antique finishes.'
    ]
  },
  {
    id: 'light-summer',
    name: 'Light Summer',
    da: 'Light and cool-leaning',
    family: 'summer',
    dominant: 'light',
    secondary: 'cool',
    temp: -0.4,
    value: 0.8,
    chroma: 0.1,
    contrast: 'low',
    intro: 'Light Summer is light, cool and soft, with a delicate and fresh appearance. It suits you if you have light ash blonde or light brown hair, light eyes and fair skin with a cool or neutral undertone. Think of pastels in haze and sea air.',
    neighbours: ['light-spring', 'true-summer'],
    palette: {
      neutrals: [
        { n: 'Soft white', h: '#F4F2EE' },
        { n: 'Rose beige', h: '#D8CFC8' },
        { n: 'Light dove grey', h: '#BFC3C9' },
        { n: 'Cool taupe', h: '#9A8F8E' },
        { n: 'Light slate grey', h: '#8C96A3' },
        { n: 'Cocoa rose', h: '#A78C8A' },
        { n: 'Grey navy', h: '#4A5A78' }
      ],
      lights: [
        { n: 'Light pink', h: '#F3C6CF' },
        { n: 'Light lavender', h: '#D2C7E8' },
        { n: 'Powder blue', h: '#BCD3EA' },
        { n: 'Light aqua', h: '#B6E0DD' },
        { n: 'Ice blue', h: '#DCEAF5' },
        { n: 'Light lilac', h: '#E3C8E6' }
      ],
      mids: [
        { n: 'Rose red', h: '#E28DA5' },
        { n: 'Hydrangea blue', h: '#8FA9DB' },
        { n: 'Cool mint', h: '#8FD3BF' },
        { n: 'Lavender', h: '#A79BD3' },
        { n: 'Watermelon pink', h: '#EB8C9C' },
        { n: 'Cool aqua', h: '#6FC1C4' },
        { n: 'Grey blue', h: '#7D98B8' }
      ],
      accents: [
        { n: 'Raspberry pink', h: '#D8577E' },
        { n: 'Periwinkle', h: '#7F8FE0' },
        { n: 'Clear blue', h: '#4F7FCF' },
        { n: 'Cool turquoise', h: '#2FA7A8' },
        { n: 'Orchid', h: '#B46FC0' },
        { n: 'Cool watermelon', h: '#E2546A' }
      ],
      darks: [
        { n: 'Grey navy', h: '#4A5A78' },
        { n: 'Slate grey', h: '#5F6977' },
        { n: 'Muted blueberry', h: '#4E4F7A' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'far too harsh for light, soft features' },
      { n: 'Orange', h: '#F07A1E', why: 'too warm and loud' },
      { n: 'Rust', h: '#A2471F', why: 'warm and heavy, makes the skin look ruddy' },
      { n: 'Dark chocolate', h: '#3E2618', why: 'too deep and warm' },
      { n: 'Golden ochre', h: '#C08A1E', why: 'makes the skin look sallow and tired' },
      { n: 'Olive green', h: '#6B6B2F', why: 'earthy and gloomy against cool skin' }
    ],
    metals: { best: ['polished silver', 'white gold', 'platinum'], ok: ['rose gold', 'light champagne gold'], avoid: ['yellow gold in large amounts', 'copper', 'dark bronze'] },
    prints: 'Soft, small to medium patterns with low contrast suit you best, such as watercolour florals, fine stripes and tone-on-tone prints in pastels.',
    makeup: {
      lips: [
        { n: 'Cool pink', h: '#E08FA3' },
        { n: 'Light raspberry', h: '#D46A8A' },
        { n: 'Rose nude', h: '#D9A3A8' },
        { n: 'Soft watermelon', h: '#E57D8C' }
      ],
      blush: [
        { n: 'Light pink', h: '#EDA9B8' },
        { n: 'Cool peach pink', h: '#ECAAA8' }
      ],
      eyes: [
        { n: 'Pearl pink', h: '#E8D5D8' },
        { n: 'Light taupe', h: '#A89C99' },
        { n: 'Lavender', h: '#A79BD3' },
        { n: 'Grey blue', h: '#7D98B8' },
        { n: 'Grey navy liner', h: '#4A5A78' }
      ],
      avoid: 'Avoid orange and brown lips, copper eyeshadows and heavy black eyeliner.'
    },
    black: 'Black is too heavy; wear grey navy, slate grey or soft charcoal. Soft white is better than sharp pure white, though pure white works in small doses.',
    tips: [
      'Stay light and soft - pair two pastels rather than creating contrast.',
      'Grey navy and light grey are your best base colours.',
      'Silver and white gold beautifully flatter your skin.',
      'Avoid warm earth tones close to the face, scarves included.'
    ]
  },
  {
    id: 'true-summer',
    name: 'True Summer',
    da: 'Cool and soft',
    family: 'summer',
    dominant: 'cool',
    secondary: 'soft',
    temp: -0.9,
    value: 0.2,
    chroma: -0.2,
    contrast: 'medium',
    intro: 'True Summer is the coolest of the summer types, with bluish, rosy and greyish colours in medium-light tones. It suits you if you have cool, often rosy skin, ashy hair and blue, grey or grey-green eyes. The colours should be cool and elegant, never golden.',
    neighbours: ['light-summer', 'soft-summer'],
    palette: {
      neutrals: [
        { n: 'Soft white', h: '#EEEEEA' },
        { n: 'Rose beige', h: '#CDBFBB' },
        { n: 'Dove grey', h: '#A2A7B0' },
        { n: 'Cool taupe', h: '#8A7F80' },
        { n: 'Cocoa mauve', h: '#7A6466' },
        { n: 'Slate grey', h: '#5F6B7A' },
        { n: 'Blue-grey navy', h: '#34445E' }
      ],
      lights: [
        { n: 'Powder pink', h: '#E8BFC8' },
        { n: 'Light grey blue', h: '#B3C6DB' },
        { n: 'Light lavender', h: '#C6BEDD' },
        { n: 'Cool mint', h: '#B2D8CC' },
        { n: 'Icy pink', h: '#F0D3DA' }
      ],
      mids: [
        { n: 'Rose', h: '#C77E96' },
        { n: 'Dusty blue', h: '#7894B8' },
        { n: 'Cool jade', h: '#6FA89A' },
        { n: 'Lavender', h: '#9C8EC4' },
        { n: 'Muted raspberry', h: '#B85A7A' },
        { n: 'Muted aqua', h: '#5FA3AC' },
        { n: 'Mauve pink', h: '#B07D97' }
      ],
      accents: [
        { n: 'Raspberry', h: '#B83E6A' },
        { n: 'Cool red', h: '#C2384F' },
        { n: 'Cornflower blue', h: '#4C6FB8' },
        { n: 'Petrol blue', h: '#2F7C8C' },
        { n: 'Plum violet', h: '#7E4E9A' },
        { n: 'Muted fuchsia', h: '#C14E8C' }
      ],
      darks: [
        { n: 'Soft navy', h: '#2F3D5C' },
        { n: 'Dark slate', h: '#4E5866' },
        { n: 'Blueberry', h: '#3F3F6B' },
        { n: 'Deep rosewood', h: '#6A3F52' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'too harsh, brings out dark circles under the eyes' },
      { n: 'Orange', h: '#F07A1E', why: 'too warm, clashes with rosy skin' },
      { n: 'Golden yellow', h: '#F2B31A', why: 'makes the skin look sallow' },
      { n: 'Camel', h: '#C19A6B', why: 'warm and golden, blurs your cool features' },
      { n: 'Rust', h: '#A2471F', why: 'too warm and earthy' },
      { n: 'Warm olive', h: '#77702F', why: 'gives the skin a tired, grey-yellow cast' }
    ],
    metals: { best: ['polished silver', 'platinum', 'white gold'], ok: ['rose gold', 'matte silver'], avoid: ['yellow gold', 'copper', 'brass'] },
    prints: 'Medium-sized patterns with low to medium contrast and soft transitions suit you, such as paisley, florals and stripes in blue, pink and grey.',
    makeup: {
      lips: [
        { n: 'Cool pink', h: '#C9718A' },
        { n: 'Raspberry', h: '#B0476E' },
        { n: 'Rose berry', h: '#A34C66' },
        { n: 'Mauve nude', h: '#B8848F' }
      ],
      blush: [
        { n: 'Cool pink', h: '#D98FA3' },
        { n: 'Muted berry', h: '#C27088' }
      ],
      eyes: [
        { n: 'Pearl grey', h: '#C8C8CC' },
        { n: 'Cool taupe', h: '#8A7F80' },
        { n: 'Plum', h: '#6E4E73' },
        { n: 'Grey blue', h: '#6F86A6' },
        { n: 'Navy liner', h: '#2F3D5C' }
      ],
      avoid: 'Avoid coral, orange and golden bronze tones on lips and eyes, as well as warm brown eyeliners.'
    },
    black: 'Black is too harsh; use navy, slate grey or blueberry as your dark base. Choose soft white over sharp pure white, and never cream or yellowish white.',
    tips: [
      'Stick to cool tones with a blue or pink cast.',
      'Navy and grey are your classic base colours.',
      'Tone-on-tone outfits in blue or pink look elegant on you.',
      'Choose silver and white gold, and avoid yellow gold close to the face.'
    ]
  },
  {
    id: 'soft-summer',
    name: 'Soft Summer',
    da: 'Soft and cool-leaning',
    family: 'summer',
    dominant: 'soft',
    secondary: 'cool',
    temp: -0.3,
    value: 0.0,
    chroma: -0.8,
    contrast: 'low',
    intro: 'Soft Summer is muted, greyish and gently cool, with colours like a landscape in mist. It suits you if you have ash brown or dark blonde hair, greyish or greenish eyes and skin without strong contrast. Clear, loud colours overpower you, while soft, dusty colours bring out your natural elegance.',
    neighbours: ['true-summer', 'soft-autumn'],
    palette: {
      neutrals: [
        { n: 'Soft oyster white', h: '#E6E3DD' },
        { n: 'Rose taupe', h: '#A8958F' },
        { n: 'Cool taupe', h: '#8A817C' },
        { n: 'Mid grey', h: '#8C8F93' },
        { n: 'Cool cocoa', h: '#6B5A56' },
        { n: 'Slate grey', h: '#5D6670' },
        { n: 'Grey navy', h: '#3D4859' }
      ],
      lights: [
        { n: 'Light dusty pink', h: '#D9B8BB' },
        { n: 'Light sage grey', h: '#BAC4BC' },
        { n: 'Haze blue', h: '#B4C0CC' },
        { n: 'Light lavender grey', h: '#C4BDCC' },
        { n: 'Pearl mint', h: '#C3D3CE' }
      ],
      mids: [
        { n: 'Old rose', h: '#B88A93' },
        { n: 'Cool sage', h: '#8FA394' },
        { n: 'Dusty blue', h: '#7C8EA3' },
        { n: 'Muted lavender', h: '#9A8FAE' },
        { n: 'Dove green', h: '#6F9696' },
        { n: 'Mauve', h: '#9D7E8C' }
      ],
      accents: [
        { n: 'Muted raspberry', h: '#A3566E' },
        { n: 'Dusty petrol', h: '#4D7C80' },
        { n: 'Muted cornflower', h: '#5E739E' },
        { n: 'Rosewood', h: '#9C5F6A' },
        { n: 'Muted plum', h: '#6E4C66' },
        { n: 'Cool jade', h: '#5E8C7C' }
      ],
      darks: [
        { n: 'Grey navy', h: '#3D4859' },
        { n: 'Soft charcoal', h: '#4E4E52' },
        { n: 'Muted aubergine', h: '#4F3A4A' },
        { n: 'Dark slate green', h: '#3F5552' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'too harsh, creates strong contrast and shadows' },
      { n: 'Pure white', h: '#FFFFFF', why: 'too sharp, makes the skin look grey' },
      { n: 'Bright orange', h: '#FF7A00', why: 'too warm and saturated' },
      { n: 'Neon pink', h: '#FF2E93', why: 'completely overpowers soft features' },
      { n: 'Golden yellow', h: '#F2B31A', why: 'too warm and clear' },
      { n: 'Bright turquoise', h: '#00BFB3', why: 'too sharp and electric' }
    ],
    metals: { best: ['matte silver', 'white gold', 'pewter'], ok: ['rose gold', 'matte champagne gold'], avoid: ['polished yellow gold', 'copper', 'high-shine chrome'] },
    prints: 'Choose soft, blurred patterns with low contrast, such as marled knits, watercolour, muted paisley and tone-on-tone checks - avoid sharp, graphic prints.',
    makeup: {
      lips: [
        { n: 'Rosewood', h: '#A86A72' },
        { n: 'Mauve', h: '#A07583' },
        { n: 'Muted berry', h: '#93506A' },
        { n: 'Rose nude', h: '#BE9395' }
      ],
      blush: [
        { n: 'Muted pink', h: '#C9959B' },
        { n: 'Rosewood', h: '#B57E84' }
      ],
      eyes: [
        { n: 'Cool taupe', h: '#8A817C' },
        { n: 'Grey lilac', h: '#8C7F95' },
        { n: 'Sage grey', h: '#8FA394' },
        { n: 'Slate', h: '#5D6670' },
        { n: 'Grey-brown liner', h: '#4E4744' }
      ],
      avoid: 'Avoid bright red or orange lips, glitter in strong colours and jet black eyeliner.'
    },
    black: 'Black is too harsh; wear grey navy, soft charcoal or aubergine. Pure white is too sharp, so choose soft oyster white or light grey instead.',
    tips: [
      'Blend closely related colours - such as rose taupe with old rose - for a harmonious look.',
      'Textures like knitwear, suede and linen suit you better than shiny fabrics.',
      'Keep the contrast low between top and bottom.',
      'Matte silver and pewter are better than high shine.'
    ]
  },
  {
    id: 'soft-autumn',
    name: 'Soft Autumn',
    da: 'Soft and warm-leaning',
    family: 'autumn',
    dominant: 'soft',
    secondary: 'warm',
    temp: 0.3,
    value: 0.0,
    chroma: -0.8,
    contrast: 'low',
    intro: 'Soft Autumn is muted and gently warm, with colours like dried herbs, sand and late summer light. It suits you if you have dark blonde or light brown hair with golden glints, softly coloured eyes and skin with low contrast. The colours should be dusty and warm, never sharp or cold.',
    neighbours: ['soft-summer', 'true-autumn'],
    palette: {
      neutrals: [
        { n: 'Oat milk', h: '#EDE4D3' },
        { n: 'Soft camel', h: '#B8986F' },
        { n: 'Mushroom', h: '#A69580' },
        { n: 'Warm taupe', h: '#8C7B69' },
        { n: 'Olive grey', h: '#7A7660' },
        { n: 'Cocoa', h: '#6E5847' },
        { n: 'Soft brown', h: '#5C4A3A' }
      ],
      lights: [
        { n: 'Peach beige', h: '#E8C9AE' },
        { n: 'Soft butter yellow', h: '#E8D7A0' },
        { n: 'Light sage', h: '#C3C9A8' },
        { n: 'Light dusty aqua', h: '#B5CCC3' },
        { n: 'Muted light salmon', h: '#E3B9A6' }
      ],
      mids: [
        { n: 'Soft salmon', h: '#D19A82' },
        { n: 'Sage', h: '#9BA77F' },
        { n: 'Dusty teal', h: '#6F9590' },
        { n: 'Muted mustard', h: '#C2A35B' },
        { n: 'Soft terracotta', h: '#C07E62' },
        { n: 'Warm old rose', h: '#C49088' },
        { n: 'Muted olive', h: '#8C8A5A' }
      ],
      accents: [
        { n: 'Muted rust', h: '#A9603F' },
        { n: 'Warm jade', h: '#4E8072' },
        { n: 'Dark salmon', h: '#B86A55' },
        { n: 'Grey-green petrol', h: '#3F6E6E' },
        { n: 'Bronze yellow', h: '#A88A3C' },
        { n: 'Warm raspberry', h: '#9E5A5E' }
      ],
      darks: [
        { n: 'Dark olive', h: '#4E4B33' },
        { n: 'Coffee', h: '#4A3B30' },
        { n: 'Muted petrol', h: '#2F4E52' },
        { n: 'Dark rose brown', h: '#5E3E3A' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'too harsh and cold against soft, warm features' },
      { n: 'Pure white', h: '#FFFFFF', why: 'too sharp, dulls the skin' },
      { n: 'Bright fuchsia', h: '#E0218A', why: 'cool and loud' },
      { n: 'Bright royal blue', h: '#1F4FD8', why: 'too clear and cool' },
      { n: 'Ice blue', h: '#DDEFFA', why: 'cold and pale, makes the skin look grey' },
      { n: 'Neon green', h: '#39FF14', why: 'artificial and overpowering' }
    ],
    metals: { best: ['matte gold', 'antique gold', 'rose gold'], ok: ['bronze', 'matte silver'], avoid: ['polished silver', 'chrome', 'platinum'] },
    prints: 'Soft, organic patterns with low contrast suit you, such as animal prints in muted tones, leaves, tweed and marled checks.',
    makeup: {
      lips: [
        { n: 'Warm rosewood', h: '#A96B60' },
        { n: 'Soft terracotta', h: '#B87563' },
        { n: 'Peach nude', h: '#C9927C' },
        { n: 'Muted salmon', h: '#C27C68' }
      ],
      blush: [
        { n: 'Soft peach', h: '#D9A08A' },
        { n: 'Warm rosewood', h: '#C48A7E' }
      ],
      eyes: [
        { n: 'Mushroom', h: '#A69580' },
        { n: 'Matte bronze', h: '#9A7650' },
        { n: 'Sage', h: '#8C9570' },
        { n: 'Cocoa', h: '#6E5847' },
        { n: 'Olive-brown liner', h: '#4E4B33' }
      ],
      avoid: 'Avoid cool pink and fuchsia lips, black eyeliner and metallic blue or silver eyeshadows.'
    },
    black: 'Black is too harsh; use coffee, dark olive or cocoa as your dark base. Choose oat milk or soft cream over pure white.',
    tips: [
      'Mix warm neutrals such as camel, taupe and olive tone-on-tone.',
      'Natural materials like wool, linen and suede strengthen your look.',
      'Keep contrast low and transitions soft.',
      'Matte or antique gold is more flattering than polished silver.'
    ]
  },
  {
    id: 'true-autumn',
    name: 'True Autumn',
    da: 'Warm and rich',
    family: 'autumn',
    dominant: 'warm',
    secondary: 'soft',
    temp: 0.9,
    value: -0.2,
    chroma: -0.3,
    contrast: 'medium',
    intro: 'True Autumn is the warmest of the autumn types, with rich, earthy colours like spices, forest floor and autumn leaves. It suits you if you have golden or peachy skin, reddish, copper or golden brown hair and warm brown, green or hazel eyes. Cool colours make you look pale.',
    neighbours: ['soft-autumn', 'deep-autumn'],
    palette: {
      neutrals: [
        { n: 'Warm cream', h: '#F0E2C4' },
        { n: 'Camel', h: '#B8874E' },
        { n: 'Khaki', h: '#A59263' },
        { n: 'Tobacco', h: '#8A6A44' },
        { n: 'Olive', h: '#6B6A2E' },
        { n: 'Mid brown', h: '#7A4E2D' },
        { n: 'Dark chocolate', h: '#4A2F1E' }
      ],
      lights: [
        { n: 'Light apricot', h: '#F1C49A' },
        { n: 'Warm butter yellow', h: '#EFD28A' },
        { n: 'Light pistachio', h: '#C8CC8A' },
        { n: 'Light terracotta', h: '#E3A984' },
        { n: 'Warm pale sage', h: '#C2C29A' }
      ],
      mids: [
        { n: 'Pumpkin', h: '#D9762B' },
        { n: 'Terracotta', h: '#C1593A' },
        { n: 'Mustard', h: '#C99A2E' },
        { n: 'Moss green', h: '#7D8A3A' },
        { n: 'Warm teal', h: '#2F7F79' },
        { n: 'Warm salmon', h: '#DE8A62' },
        { n: 'Ginger', h: '#B86B2E' }
      ],
      accents: [
        { n: 'Rust', h: '#A2471F' },
        { n: 'Tomato red', h: '#C93A27' },
        { n: 'Golden ochre', h: '#C08A1E' },
        { n: 'Warm petrol', h: '#1F6A6A' },
        { n: 'Copper', h: '#B4652E' },
        { n: 'Olive green', h: '#6B8C23' }
      ],
      darks: [
        { n: 'Dark chocolate', h: '#4A2F1E' },
        { n: 'Dark olive', h: '#3F3F1E' },
        { n: 'Dark petrol', h: '#1E4A4D' },
        { n: 'Mahogany', h: '#5C2A1E' }
      ]
    },
    avoid: [
      { n: 'Jet black', h: '#0E0E0E', why: 'too cold, drains the warm glow' },
      { n: 'Pure white', h: '#FFFFFF', why: 'too sharp and cold' },
      { n: 'Icy pink', h: '#F3D7E3', why: 'cool and pale, makes the skin look sallow' },
      { n: 'Fuchsia', h: '#C8217D', why: 'blue-toned, clashes with warm skin' },
      { n: 'Cool grey', h: '#9AA1AB', why: 'makes the skin look grey and tired' },
      { n: 'Ice blue', h: '#DDEFFA', why: 'too cold and weak' }
    ],
    metals: { best: ['yellow gold', 'antique gold', 'copper', 'bronze'], ok: ['brass', 'rose gold'], avoid: ['polished silver', 'platinum', 'white gold'] },
    prints: 'Medium-sized, rich patterns with medium contrast suit you, such as paisley, animal prints, checks, leaves and ethnic patterns in earth tones.',
    makeup: {
      lips: [
        { n: 'Terracotta', h: '#B5563C' },
        { n: 'Warm brick red', h: '#A8402E' },
        { n: 'Caramel nude', h: '#B57A57' },
        { n: 'Warm coral', h: '#CF6A4C' }
      ],
      blush: [
        { n: 'Warm terracotta', h: '#C97A5A' },
        { n: 'Apricot', h: '#DE9468' }
      ],
      eyes: [
        { n: 'Golden bronze', h: '#A8743E' },
        { n: 'Copper', h: '#B4652E' },
        { n: 'Moss green', h: '#6E7A34' },
        { n: 'Warm brown', h: '#6B4429' },
        { n: 'Chocolate liner', h: '#3E2618' }
      ],
      avoid: 'Avoid cool pink and lilac lips, grey and silver eyeshadows and black eyeliner.'
    },
    black: 'Black is too cold; wear dark chocolate, dark olive or mahogany. Choose warm cream or ivory over pure white.',
    tips: [
      'Brown, camel and olive are your base colours - they replace black and grey.',
      'Spice colours such as rust, mustard and pumpkin are your stars.',
      'Gold, copper and bronze suit you better than silver.',
      'Textures like tweed, suede and leather enhance your warm look.'
    ]
  },
  {
    id: 'deep-autumn',
    name: 'Deep Autumn',
    da: 'Deep and warm-leaning',
    family: 'autumn',
    dominant: 'deep',
    secondary: 'warm',
    temp: 0.4,
    value: -0.8,
    chroma: 0.0,
    contrast: 'high',
    intro: 'Deep Autumn is dark, rich and warm, with colours like espresso, spices and deep forest. It suits you if you have dark hair, dark eyes and skin with a warm or neutral undertone and clear depth. Light pastels vanish on you, while dark, saturated colours give you strength.',
    neighbours: ['true-autumn', 'deep-winter'],
    palette: {
      neutrals: [
        { n: 'Deep cream', h: '#EADCC2' },
        { n: 'Deep camel', h: '#A87845' },
        { n: 'Tobacco', h: '#6E4E2E' },
        { n: 'Dark taupe', h: '#5E4C3D' },
        { n: 'Dark olive', h: '#3E3D20' },
        { n: 'Warm charcoal', h: '#3A3634' },
        { n: 'Espresso', h: '#2E211A' }
      ],
      lights: [
        { n: 'Warm beige', h: '#E2C9A3' },
        { n: 'Light mustard', h: '#E0C27A' },
        { n: 'Light terracotta', h: '#E3AE8C' },
        { n: 'Soft pistachio', h: '#BFC28A' },
        { n: 'Light rust rose', h: '#D9A08C' }
      ],
      mids: [
        { n: 'Terracotta', h: '#B5533A' },
        { n: 'Mustard', h: '#B8872A' },
        { n: 'Moss green', h: '#6B7230' },
        { n: 'Deep teal', h: '#1F6B6B' },
        { n: 'Paprika', h: '#B63A2A' },
        { n: 'Rose brown', h: '#7A3B45' },
        { n: 'Ginger', h: '#A55A28' }
      ],
      accents: [
        { n: 'Deep tomato red', h: '#A8281E' },
        { n: 'Golden ochre', h: '#B67E14' },
        { n: 'Warm emerald', h: '#1E6B4F' },
        { n: 'Petrol', h: '#0F5A66' },
        { n: 'Copper', h: '#A85A28' },
        { n: 'Warm burgundy', h: '#7A1E24' }
      ],
      darks: [
        { n: 'Espresso', h: '#2E211A' },
        { n: 'Dark olive', h: '#3E3D20' },
        { n: 'Dark petrol', h: '#123C40' },
        { n: 'Warm aubergine', h: '#3E1F2A' },
        { n: 'Dark mahogany', h: '#4A1C14' }
      ]
    },
    avoid: [
      { n: 'Pastel pink', h: '#F4C6D4', why: 'too light and cool, fades against deep features' },
      { n: 'Ice blue', h: '#DDEFFA', why: 'cold and pale, makes the skin look grey' },
      { n: 'Light lavender', h: '#D8CDEB', why: 'too cool and weak' },
      { n: 'Cool grey', h: '#A9AFB8', why: 'drains the warmth from the skin' },
      { n: 'Neon pink', h: '#FF2E93', why: 'artificial and cool' },
      { n: 'Light silver grey', h: '#C9CCD1', why: 'too light and cold' }
    ],
    metals: { best: ['yellow gold', 'antique gold', 'bronze', 'copper'], ok: ['brass', 'gunmetal'], avoid: ['polished silver', 'pale white gold', 'pale rose gold'] },
    prints: 'You can wear medium to large, rich patterns with medium to high contrast, such as paisley, animal prints, kilim patterns and dark florals on a deep ground.',
    makeup: {
      lips: [
        { n: 'Brick red', h: '#8E3324' },
        { n: 'Warm burgundy', h: '#6E1E22' },
        { n: 'Chocolate rosewood', h: '#7A4438' },
        { n: 'Terracotta', h: '#A84E36' }
      ],
      blush: [
        { n: 'Warm terracotta', h: '#B56A4E' },
        { n: 'Deep peach', h: '#C77A5A' }
      ],
      eyes: [
        { n: 'Bronze', h: '#8E5E30' },
        { n: 'Dark copper', h: '#8A4A22' },
        { n: 'Dark olive', h: '#4E4E26' },
        { n: 'Aubergine', h: '#4A2632' },
        { n: 'Espresso liner', h: '#2E211A' }
      ],
      avoid: 'Avoid light pastels and cool pink on the lips, as well as silver and ice blue eyeshadows.'
    },
    black: 'Black can be worn, especially in accessories and trousers, but espresso and dark olive are more flattering close to the face. Wear deep cream instead of pure white.',
    tips: [
      'Dark colours are your base - espresso, olive and petrol replace grey.',
      'Pair a dark neutral with a rich accent such as rust or emerald.',
      'You can carry stronger contrast than the other autumn types.',
      'Gold and bronze in bold jewellery suit you.'
    ]
  },
  {
    id: 'deep-winter',
    name: 'Deep Winter',
    da: 'Deep and cool',
    family: 'winter',
    dominant: 'deep',
    secondary: 'cool',
    temp: -0.4,
    value: -0.8,
    chroma: 0.4,
    contrast: 'high',
    intro: 'Deep Winter is dark, cool and intense, with colours like jewels against a night sky. It suits you if you have dark hair, dark eyes and clear contrast with your skin, which can be either light or dark. Black is one of your best colours, while soft or warm earth tones make you look tired.',
    neighbours: ['deep-autumn', 'true-winter'],
    palette: {
      neutrals: [
        { n: 'Soft white', h: '#F2F2EF' },
        { n: 'Cool grey', h: '#8E9097' },
        { n: 'Cool dark taupe', h: '#5A4E4E' },
        { n: 'Cool chocolate', h: '#3A2826' },
        { n: 'Charcoal', h: '#2B2B2E' },
        { n: 'Dark navy', h: '#1A2340' },
        { n: 'Black', h: '#121212' }
      ],
      lights: [
        { n: 'Icy pink', h: '#F2D6E1' },
        { n: 'Ice blue', h: '#D7E6F5' },
        { n: 'Icy mint', h: '#D3EFE6' },
        { n: 'Icy lavender', h: '#E0D8F0' }
      ],
      mids: [
        { n: 'Royal blue', h: '#2747A8' },
        { n: 'Emerald', h: '#0B7A55' },
        { n: 'Ruby red', h: '#B0173A' },
        { n: 'Deep fuchsia', h: '#B01F6E' },
        { n: 'Cool teal', h: '#0E6E78' },
        { n: 'Amethyst', h: '#6B3FA0' }
      ],
      accents: [
        { n: 'Ruby', h: '#9E0F2E' },
        { n: 'Clear cool red', h: '#C8102E' },
        { n: 'Dark emerald', h: '#00664A' },
        { n: 'Sapphire', h: '#1C3F94' },
        { n: 'Plum', h: '#5E1E5A' },
        { n: 'Magenta', h: '#A3125E' }
      ],
      darks: [
        { n: 'Black', h: '#121212' },
        { n: 'Dark navy', h: '#1A2340' },
        { n: 'Aubergine', h: '#3B1A3E' },
        { n: 'Dark forest green', h: '#12382C' },
        { n: 'Burgundy', h: '#4E0E22' }
      ]
    },
    avoid: [
      { n: 'Orange', h: '#F07A1E', why: 'too warm and light, clashes with cool depth' },
      { n: 'Warm camel', h: '#C19A6B', why: 'golden and flat, makes the skin look sallow' },
      { n: 'Golden yellow', h: '#F2B31A', why: 'too warm' },
      { n: 'Dusty sage', h: '#A3AE96', why: 'too soft and greyish' },
      { n: 'Pastel peach', h: '#F6C3A5', why: 'too light and warm, fades away' },
      { n: 'Warm beige', h: '#D9C6A5', why: 'blurs the contrast in the face' }
    ],
    metals: { best: ['polished silver', 'white gold', 'platinum', 'gunmetal'], ok: ['cool-toned yellow gold', 'dark rose gold'], avoid: ['brass', 'matte antique gold', 'copper'] },
    prints: 'Large, graphic patterns with high contrast suit you, such as black and white stripes, bold florals on a dark ground and jewel colours against black.',
    makeup: {
      lips: [
        { n: 'Cool ruby', h: '#9E1A36' },
        { n: 'Burgundy', h: '#6A1530' },
        { n: 'Deep berry', h: '#7E2048' },
        { n: 'Cool rosewood', h: '#8E4A5A' }
      ],
      blush: [
        { n: 'Cool berry', h: '#B04A6A' },
        { n: 'Deep pink', h: '#B85C78' }
      ],
      eyes: [
        { n: 'Cool grey', h: '#6E7078' },
        { n: 'Aubergine', h: '#4A2A4E' },
        { n: 'Dark emerald', h: '#0E4A3A' },
        { n: 'Cool chocolate', h: '#3A2826' },
        { n: 'Black liner', h: '#121212' }
      ],
      avoid: 'Avoid orange, coral and peach lips, as well as golden and copper eyeshadows.'
    },
    black: 'Black is one of your strongest colours and can be worn right up to the face. Use soft or pure white for contrast, never cream or yellowish white.',
    tips: [
      'Black, navy and dark chocolate are your base colours.',
      'Add one jewel colour such as emerald or ruby for life.',
      'High contrast, like black with white, suits you.',
      'Silver and platinum bring out your cool features.'
    ]
  },
  {
    id: 'true-winter',
    name: 'True Winter',
    da: 'Cool and clear',
    family: 'winter',
    dominant: 'cool',
    secondary: 'clear',
    temp: -0.9,
    value: -0.2,
    chroma: 0.7,
    contrast: 'high',
    intro: 'True Winter is the coolest of all the types, with pure, bluish and icy colours and strong contrast. It suits you if you have cool skin, dark or ashy hair and clear eyes, often dark or ice blue. Warm and golden colours make you look sallow.',
    neighbours: ['deep-winter', 'bright-winter'],
    palette: {
      neutrals: [
        { n: 'Pure white', h: '#FFFFFF' },
        { n: 'Ice grey', h: '#D9DCE1' },
        { n: 'Cool mid grey', h: '#8A8D93' },
        { n: 'Charcoal', h: '#333438' },
        { n: 'Navy', h: '#1B2A5C' },
        { n: 'Black', h: '#0F0F10' }
      ],
      lights: [
        { n: 'Icy pink', h: '#F5D9E6' },
        { n: 'Ice blue', h: '#DCEBFA' },
        { n: 'Icy mint', h: '#D9F4EA' },
        { n: 'Icy lilac', h: '#E6DDF6' },
        { n: 'Icy lemon', h: '#F5F7C9' }
      ],
      mids: [
        { n: 'Royal blue', h: '#1F44B8' },
        { n: 'Bright pink', h: '#E0418E' },
        { n: 'Emerald', h: '#009266' },
        { n: 'Cool red', h: '#D0103A' },
        { n: 'Violet', h: '#6C3BB5' },
        { n: 'Cool turquoise', h: '#0095A8' }
      ],
      accents: [
        { n: 'Blue-toned red', h: '#CC0033' },
        { n: 'Fuchsia', h: '#D1127A' },
        { n: 'Electric blue', h: '#0F4FE0' },
        { n: 'Bright emerald', h: '#008C5A' },
        { n: 'Cool lemon', h: '#F2EE3A' }
      ],
      darks: [
        { n: 'Black', h: '#0F0F10' },
        { n: 'Dark navy', h: '#141E4A' },
        { n: 'Cool burgundy', h: '#5C0A28' },
        { n: 'Dark spruce green', h: '#0B3D2E' },
        { n: 'Aubergine', h: '#3A1340' }
      ]
    },
    avoid: [
      { n: 'Orange', h: '#F07A1E', why: 'too warm, makes the skin look sallow' },
      { n: 'Camel', h: '#C19A6B', why: 'golden and flat, drains the contrast' },
      { n: 'Golden ochre', h: '#C08A1E', why: 'too warm and earthy' },
      { n: 'Olive', h: '#707040', why: 'muddy and warm' },
      { n: 'Rust', h: '#A2471F', why: 'too warm and brownish' },
      { n: 'Peach', h: '#F6C3A5', why: 'too warm and soft' }
    ],
    metals: { best: ['polished silver', 'platinum', 'white gold'], ok: ['gunmetal', 'cool rose gold'], avoid: ['yellow gold', 'brass', 'copper', 'bronze'] },
    prints: 'Graphic, bold patterns with high contrast are yours, such as black and white, houndstooth, wide stripes and geometric prints in pure colours.',
    makeup: {
      lips: [
        { n: 'Blue-toned red', h: '#B8102E' },
        { n: 'Fuchsia', h: '#C21A72' },
        { n: 'Cool berry', h: '#8E1A4A' },
        { n: 'Cool pink', h: '#D0607E' }
      ],
      blush: [
        { n: 'Cool pink', h: '#E07A9A' },
        { n: 'Fuchsia pink', h: '#D0508A' }
      ],
      eyes: [
        { n: 'Silver grey', h: '#B5B8BE' },
        { n: 'Charcoal', h: '#333438' },
        { n: 'Navy', h: '#1B2A5C' },
        { n: 'Violet', h: '#5A3090' },
        { n: 'Black liner', h: '#0F0F10' }
      ],
      avoid: 'Avoid coral, orange and brown nude lips, as well as golden and bronze eyeshadows.'
    },
    black: 'Black and pure white are your signature colours and can be worn together right up to the face. Avoid cream, ivory and other yellowish whites.',
    tips: [
      'Black, white, navy and charcoal are your base colours.',
      'Pure, cool accent colours such as royal blue or fuchsia lift everything.',
      'High contrast is your strength - black with white is always right.',
      'Choose silver, platinum and white gold over gold.'
    ]
  },
  {
    id: 'bright-winter',
    name: 'Bright Winter',
    da: 'Clear and cool-leaning',
    family: 'winter',
    dominant: 'clear',
    secondary: 'cool',
    temp: -0.3,
    value: 0.0,
    chroma: 0.9,
    contrast: 'high',
    intro: 'Bright Winter is the most intense and electric type, with pure, saturated colours and very high contrast. It suits you if you have dark hair, fair or clear skin and sparkling eyes, often with sharp contrast between the iris and the whites of the eyes. Muted, dusty colours make you look dull.',
    neighbours: ['true-winter', 'bright-spring'],
    palette: {
      neutrals: [
        { n: 'Pure white', h: '#FFFFFF' },
        { n: 'Cool silver grey', h: '#B5B8BE' },
        { n: 'Mid grey', h: '#7A7D84' },
        { n: 'Cool chocolate', h: '#3C2A28' },
        { n: 'Charcoal', h: '#2F3035' },
        { n: 'Clear navy', h: '#142C78' },
        { n: 'Black', h: '#0E0E10' }
      ],
      lights: [
        { n: 'Icy aqua', h: '#CFF5F2' },
        { n: 'Clear icy pink', h: '#FAD4E6' },
        { n: 'Icy lemon', h: '#F7F5B5' },
        { n: 'Clear ice blue', h: '#CDE4FF' },
        { n: 'Icy lavender', h: '#E4D9FF' }
      ],
      mids: [
        { n: 'Bright turquoise', h: '#00B2B8' },
        { n: 'Bright pink', h: '#F0388F' },
        { n: 'Bright royal blue', h: '#1F55E6' },
        { n: 'Bright emerald', h: '#00A86B' },
        { n: 'Bright violet', h: '#7B3FE4' },
        { n: 'Cool watermelon', h: '#F2546E' }
      ],
      accents: [
        { n: 'Pure red', h: '#E3002B' },
        { n: 'Electric fuchsia', h: '#F0128C' },
        { n: 'Electric blue', h: '#0050FF' },
        { n: 'Bright green', h: '#00B050' },
        { n: 'Bright lemon', h: '#F5E400' },
        { n: 'Bright purple', h: '#8A00E6' },
        { n: 'Bright cyan', h: '#00C2E0' }
      ],
      darks: [
        { n: 'Black', h: '#0E0E10' },
        { n: 'Clear navy', h: '#142C78' },
        { n: 'Dark emerald', h: '#005C3C' },
        { n: 'Dark aubergine', h: '#3D0E4A' }
      ]
    },
    avoid: [
      { n: 'Dusty rose', h: '#C9A3A3', why: 'too greyish, dims your clarity' },
      { n: 'Camel', h: '#C19A6B', why: 'flat and golden' },
      { n: 'Greige', h: '#B8AE9E', why: 'muddy, makes the skin look tired' },
      { n: 'Olive', h: '#707040', why: 'heavy and muted' },
      { n: 'Rust', h: '#A2471F', why: 'too warm and earthy' },
      { n: 'Dusty sage', h: '#A3AE96', why: 'too soft and grey' },
      { n: 'Faded mauve', h: '#9C7E8E', why: 'disappears against your strong features' }
    ],
    metals: { best: ['polished silver', 'platinum', 'white gold'], ok: ['polished yellow gold', 'chrome'], avoid: ['matte antique gold', 'bronze', 'oxidised copper'] },
    prints: 'Large, graphic, high-contrast patterns suit you, such as colour blocking, black and white with one clear colour, bold stripes and pop art inspired prints.',
    makeup: {
      lips: [
        { n: 'Bright red', h: '#D4002E' },
        { n: 'Bright fuchsia', h: '#E0157E' },
        { n: 'Bright pink', h: '#EC4A8C' },
        { n: 'Cool watermelon', h: '#E8475E' }
      ],
      blush: [
        { n: 'Clear pink', h: '#F07AA8' },
        { n: 'Cool watermelon', h: '#EE6A80' }
      ],
      eyes: [
        { n: 'Silver', h: '#C5C8CE' },
        { n: 'Charcoal', h: '#2F3035' },
        { n: 'Clear navy', h: '#142C78' },
        { n: 'Bright violet', h: '#5A1FB0' },
        { n: 'Black liner', h: '#0E0E10' }
      ],
      avoid: 'Avoid matte, brownish nude lips and dusty, warm eyeshadows in khaki or ochre.'
    },
    black: 'Black and pure white are perfect for you, ideally paired with a clear accent colour close to the face. Avoid cream and yellowish white.',
    tips: [
      'Go for maximum contrast and pure colours.',
      'One electric accent such as fuchsia or royal blue against black or white is your signature.',
      'Avoid dressing entirely in muted or beige tones.',
      'Polished silver and white gold match your clarity.'
    ]
  }
];
