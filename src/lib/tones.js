// Accent colour sets. Every service, industry, course and solution can carry a
// `tone`; components look up their classes here so the palette stays consistent.
// Full class strings are written out so Tailwind keeps them in the build.
export const tones = {
  purple: {
    solid: 'bg-purple', text: 'text-purple', textDeep: 'text-purple-deep', tint: 'bg-purple-tint', border: 'border-purple/30',
    ring: 'ring-purple/20', soft: 'text-purple-soft', grad: 'from-purple to-blue', dot: 'bg-purple',
  },
  blue: {
    solid: 'bg-blue', text: 'text-blue-deep', textDeep: 'text-blue-deep', tint: 'bg-blue-tint', border: 'border-blue/30',
    ring: 'ring-blue/20', soft: 'text-blue-soft', grad: 'from-blue to-teal', dot: 'bg-blue',
  },
  teal: {
    solid: 'bg-teal', text: 'text-teal-deep', textDeep: 'text-teal-deep', tint: 'bg-teal-tint', border: 'border-teal/30',
    ring: 'ring-teal/20', soft: 'text-teal-soft', grad: 'from-teal to-blue', dot: 'bg-teal',
  },
  orange: {
    solid: 'bg-orange', text: 'text-orange-deep', textDeep: 'text-orange-deep', tint: 'bg-orange-tint', border: 'border-orange/30',
    ring: 'ring-orange/20', soft: 'text-orange-soft', grad: 'from-orange to-pink', dot: 'bg-orange',
  },
  pink: {
    solid: 'bg-pink', text: 'text-pink-deep', textDeep: 'text-pink-deep', tint: 'bg-pink-tint', border: 'border-pink/30',
    ring: 'ring-pink/20', soft: 'text-pink-soft', grad: 'from-pink to-purple', dot: 'bg-pink',
  },
}

export const tone = (name) => tones[name] || tones.purple

// Rotate through tones for lists without their own colour.
export const toneCycle = ['purple', 'blue', 'teal', 'orange', 'pink']
export const toneAt = (i) => toneCycle[i % toneCycle.length]

// Raw colours per tone for canvas effects (soft, base, pale).
export const toneHex = {
  purple: ['#A98BF0', '#7047C9', '#D9CCFA'],
  blue: ['#7DB3F2', '#3485E8', '#CFE3FA'],
  teal: ['#6FD6CD', '#20B6AA', '#C9F0EC'],
  orange: ['#F3B282', '#E88A45', '#FBDCC4'],
  pink: ['#EC97BA', '#D95C91', '#F8D3E2'],
}
export const hexOf = (name) => toneHex[name] || toneHex.purple
