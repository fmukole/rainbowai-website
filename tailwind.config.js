/** RAINBOWAI design tokens. Every colour, gradient, font and radius used on the site lives here.
 *  Balance guide: ~35% white/light neutral, ~30% navy/charcoal, ~20% soft tints, ~15% vibrant accents. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0E1328', // deepest surface (heroes)
        navy: '#151C35', // brand deep navy
        charcoal: '#242936', // secondary dark surface
        mist: '#F5F6F8', // light grey sections
        lavender: { DEFAULT: '#F3F0FA', deep: '#E7E0F7' }, // soft lavender sections
        sky: { DEFAULT: '#EEF5FD', deep: '#DCEBFB' }, // pale blue sections
        line: '#E3E5EC', // dividers on light
        ink: '#151C35', // body text on light
        purple: { DEFAULT: '#7047C9', soft: '#A98BF0', deep: '#5634A6', tint: '#EFE9FB' },
        blue: { DEFAULT: '#3485E8', soft: '#7DB3F2', deep: '#1F63B8', tint: '#E6F0FC' },
        teal: { DEFAULT: '#20B6AA', soft: '#6FD6CD', deep: '#0C6F67', tint: '#E1F5F3' },
        orange: { DEFAULT: '#E88A45', soft: '#F3B282', deep: '#9A4C12', tint: '#FCEFE5' },
        pink: { DEFAULT: '#D95C91', soft: '#EC97BA', deep: '#B23A6E', tint: '#FBE8F0' },
        // "Violet-lit console" palette for product workspace mockups on dark sections
        ws: {
          void: '#050608', ink: '#0a0b0f', panel: '#0f1219', steel: '#151822', edge: '#1f1e2a',
          frost: '#dee1ea', mist: '#b2b8cd', quiet: '#8f94a6', violet: '#7064f2',
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { frame: '2rem', card: '1.25rem' },
      maxWidth: { site: '82rem' },
      backgroundImage: {
        // Core brand gradient: purple to blue to teal
        spectrum: 'linear-gradient(90deg, #7047C9 0%, #3485E8 50%, #20B6AA 100%)',
        // Full RAINBOWAI spectrum, used for thin accent lines and dividers only
        rainbow: 'linear-gradient(90deg, #7047C9, #3485E8, #20B6AA, #E88A45, #D95C91)',
        warm: 'linear-gradient(90deg, #E88A45 0%, #D95C91 100%)',
        // Soft section background
        aurora:
          'radial-gradient(60% 80% at 0% 0%, rgba(112,71,201,0.10), transparent 60%), radial-gradient(50% 70% at 100% 10%, rgba(52,133,232,0.10), transparent 60%), radial-gradient(60% 80% at 80% 100%, rgba(232,138,69,0.08), transparent 60%), linear-gradient(180deg, #FBFAFE, #F3F0FA)',
        // Vibrant dark background
        'aurora-dark':
          'radial-gradient(50% 70% at 10% 0%, rgba(112,71,201,0.45), transparent 60%), radial-gradient(45% 60% at 95% 20%, rgba(52,133,232,0.35), transparent 60%), radial-gradient(50% 70% at 60% 110%, rgba(217,92,145,0.30), transparent 60%), linear-gradient(180deg, #151C35, #0E1328)',
      },
      boxShadow: {
        card: '0 1px 0 rgba(21,28,53,0.05), 0 18px 40px -24px rgba(21,28,53,0.28)',
        lift: '0 2px 0 rgba(21,28,53,0.04), 0 28px 60px -28px rgba(21,28,53,0.40)',
        // Floating product panel with a restrained violet rim
        workspace: '0 0 0 1px rgba(0,0,0,0.4), 0 20px 25px -5px rgba(0,0,0,0.3), 0 8px 10px -6px rgba(0,0,0,0.3), 0 0 0 1px rgba(112,100,242,0.18), 0 0 60px -12px rgba(112,100,242,0.45)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        'pulse-dot': { '0%': { transform: 'scale(1)', opacity: '0.7' }, '100%': { transform: 'scale(2.4)', opacity: '0' } },
        typing: { '0%,80%,100%': { opacity: '0.25' }, '40%': { opacity: '1' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 1.8s ease-out infinite',
        typing: 'typing 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
