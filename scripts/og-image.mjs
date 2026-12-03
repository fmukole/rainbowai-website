// Generates public/og-default.jpg (1200x630), the image shown when pages are shared on social media.
import sharp from 'sharp'
const colors = ['#7547D8', '#5B6FE6', '#3485E8', '#2A9FD6', '#20B6AA', '#5DBF7E', '#C9BE52', '#E9A040', '#EC7342', '#E2574C', '#D94A8C', '#9B4FD6']
const cx = 930, cy = 315
const spokes = colors.map((c, k) => {
  const a = (k / colors.length) * Math.PI * 2 + 0.12
  const r0 = 70, r1 = 210
  const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0
  const x1 = cx + Math.cos(a + 0.18) * r1, y1 = cy + Math.sin(a + 0.18) * r1
  return `<path d="M${x0} ${y0} Q ${cx + Math.cos(a) * 160} ${cy + Math.sin(a) * 160} ${x1} ${y1}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${x1 + Math.cos(a + 0.18) * 20}" cy="${y1 + Math.sin(a + 0.18) * 20}" r="20" fill="${c}"/>`
}).join('')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><radialGradient id="g" cx="75%" cy="45%" r="60%"><stop offset="0" stop-color="#3a2a7a"/><stop offset="1" stop-color="#0E1328"/></radialGradient>
<linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#7547D8"/><stop offset=".5" stop-color="#3485E8"/><stop offset="1" stop-color="#20B6AA"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>${spokes}
<text x="80" y="150" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="44" fill="#fff">RAINBOW<tspan fill="#A98BF0">AI</tspan></text>
<text x="80" y="330" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="600" fill="#fff">Making AI Work</text>
<text x="80" y="415" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="600" fill="url(#t)">for Everyone.</text>
<text x="80" y="510" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#c9cbe0">AI training · consulting · automation · custom AI tools</text>
</svg>`
await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile('public/og-default.jpg')
console.log('og-default.jpg written')
