// Observable features checklist. Each option points towards essences (weights 1-3).
// Written as neutral, visible descriptions. Nothing about beauty, weight or age.
window.TRAITS = [
  { g: 'Face', id: 'face', q: 'Face shape', a: [
    { t: 'Angular, with sharp planes', e: { dramatic: 2 } },
    { t: 'Oval and even', e: { classic: 2, angelic: 1 } },
    { t: 'Round and soft', e: { youthful: 2, romantic: 1 } },
    { t: 'Broad or square', e: { natural: 2 } },
    { t: 'Heart-shaped with a pointed chin', e: { hs: 2 } },
    { t: 'Long and narrow', e: { angelic: 2, dramatic: 1 } }] },
  { g: 'Face', id: 'cheek', q: 'Cheekbones', a: [
    { t: 'High and sharply defined', e: { dramatic: 2 } },
    { t: 'Visible but smooth', e: { classic: 2 } },
    { t: 'Covered by soft, full cheeks', e: { romantic: 1, youthful: 2 } },
    { t: 'Broad and flat', e: { natural: 2 } },
    { t: 'Round "apple" cheeks when smiling', e: { hs: 2 } },
    { t: 'Long and delicate', e: { angelic: 2 } }] },
  { g: 'Face', id: 'jaw', q: 'Jawline', a: [
    { t: 'Strong and angular', e: { dramatic: 2 } },
    { t: 'Square and broad', e: { natural: 2 } },
    { t: 'Balanced, neither sharp nor soft', e: { classic: 2 } },
    { t: 'Soft and rounded', e: { romantic: 2, youthful: 1 } },
    { t: 'Narrow and tapered', e: { hs: 1, angelic: 2 } }] },
  { g: 'Face', id: 'nose', q: 'Nose', a: [
    { t: 'Long or prominent', e: { dramatic: 2 } },
    { t: 'Straight and medium', e: { classic: 2 } },
    { t: 'Short or upturned', e: { hs: 2, youthful: 1 } },
    { t: 'Broad, with a rounded tip', e: { natural: 1, romantic: 1 } },
    { t: 'Fine and narrow', e: { angelic: 2 } }] },
  { g: 'Face', id: 'eyes', q: 'Eyes', a: [
    { t: 'Large, with heavy lids', e: { romantic: 3 } },
    { t: 'Large, round and open', e: { youthful: 2 } },
    { t: 'Almond-shaped and even', e: { classic: 2 } },
    { t: 'Narrow, deep-set or intense', e: { dramatic: 2 } },
    { t: 'Outer corners tilt upwards', e: { hs: 2 } },
    { t: 'Light and luminous', e: { angelic: 2 } }] },
  { g: 'Face', id: 'brows', q: 'Eyebrows (natural shape)', a: [
    { t: 'Straight and thick', e: { natural: 2 } },
    { t: 'Sharply angled', e: { dramatic: 2 } },
    { t: 'Evenly arched', e: { classic: 2 } },
    { t: 'High, pointed arch', e: { hs: 2 } },
    { t: 'Soft and rounded', e: { romantic: 1, youthful: 1 } },
    { t: 'Fine or light', e: { angelic: 2 } }] },
  { g: 'Face', id: 'lips', q: 'Lips', a: [
    { t: 'Full', e: { romantic: 3 } },
    { t: 'Medium and balanced', e: { classic: 2 } },
    { t: 'Thin or straight', e: { dramatic: 1, natural: 1 } },
    { t: 'Corners turn upwards', e: { hs: 2 } },
    { t: 'Small, rosebud-shaped', e: { youthful: 2 } }] },
  { g: 'Face', id: 'hair', q: 'Natural hair', a: [
    { t: 'Abundant, thick or wavy', e: { romantic: 2 } },
    { t: 'Coarse or sturdy', e: { natural: 2 } },
    { t: 'Smooth and medium', e: { classic: 1 } },
    { t: 'Fine and silky', e: { angelic: 1, youthful: 1 } },
    { t: 'Springy curls', e: { hs: 1, natural: 1 } },
    { t: 'Very straight and sleek', e: { dramatic: 1 } }] },
  { g: 'Body', id: 'height', q: 'Height', a: [
    { t: 'Tall', e: { dramatic: 1, angelic: 1 } },
    { t: 'Average', e: { classic: 1 } },
    { t: 'Petite', e: { youthful: 1, hs: 1 } }] },
  { g: 'Body', id: 'lines', q: 'Body lines', a: [
    { t: 'Long, straight verticals', e: { dramatic: 2, angelic: 1 } },
    { t: 'Balanced and proportional', e: { classic: 2 } },
    { t: 'Curves at bust and hips', e: { romantic: 3 } },
    { t: 'Sturdy and athletic', e: { natural: 2 } },
    { t: 'Compact, short waist', e: { hs: 2 } },
    { t: 'Small and delicate', e: { youthful: 2 } }] },
  { g: 'Body', id: 'shoulders', q: 'Shoulders', a: [
    { t: 'Broad and square', e: { natural: 2, dramatic: 1 } },
    { t: 'Sharp and bony', e: { dramatic: 2 } },
    { t: 'Even and medium', e: { classic: 2 } },
    { t: 'Sloping and soft', e: { romantic: 2 } },
    { t: 'Narrow and delicate', e: { youthful: 1, angelic: 1 } }] },
  { g: 'Body', id: 'bones', q: 'Bone structure (wrists, collarbones, knuckles)', a: [
    { t: 'Large and visible', e: { dramatic: 2 } },
    { t: 'Medium and proportional', e: { classic: 2 } },
    { t: 'Softly padded', e: { romantic: 2 } },
    { t: 'Solid and sturdy', e: { natural: 2 } },
    { t: 'Small and fine', e: { youthful: 1, angelic: 1 } }] },
  { g: 'Overall', id: 'contrast', q: 'Contrast between hair, skin and eyes', a: [
    { t: 'High', e: { dramatic: 2 } },
    { t: 'Medium', e: { classic: 1 } },
    { t: 'Low and soft', e: { angelic: 2, romantic: 1 } }] },
  { g: 'Overall', id: 'others', q: 'People who meet you often call you', a: [
    { t: 'Striking or intimidating', e: { dramatic: 2 } },
    { t: 'Elegant and put-together', e: { classic: 2 } },
    { t: 'Sensual or warm', e: { romantic: 2 } },
    { t: 'Down-to-earth or sporty', e: { natural: 2 } },
    { t: 'Cute, cheeky or fun', e: { hs: 2 } },
    { t: 'Sweet or young-looking', e: { youthful: 2 } },
    { t: 'Dreamy or otherworldly', e: { angelic: 2 } }] }
];
