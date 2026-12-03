// Converts the owner's photos into web-sized WebP files in public/images.
// Usage: node scripts/images.mjs            (add --force to redo existing files)
// To add a photo: add a line to `sources` below (folder, file name, output name) and run again.
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const AI = 'C:/Users/Administrator/Desktop/RAINBOW AI/AI PHOTOS JPEG'
const OFFICE = 'C:/Users/Administrator/Desktop/PHOTO AFRICANS OFFICE'
const STOCK = 'photo-sources'
const OWNER = 'photo-sources/owner'

const sources = [
  [AI, 'Community Training by Rainbow AI.jpg', 'training-session'],
  [AI, 'Consulting SMME at Rainbow AI.jpg', 'consulting-meeting'],
  [AI, 'NPO Staff Training by Rainbow AI.jpg', 'workshop-room'],
  [AI, 'Why Choose Rainbow AI.jpg', 'team-planning'],
  [AI, 'Staff-meetin-at-npo.jpg', 'organisation-meeting'],
  [AI, 'Young-volunteer-at-the-office.JPG', 'professional-at-work'],
  [OFFICE, 'pexels-mikhail-nilov-9301249.jpg', 'trainer-at-screen'],
  [OFFICE, 'pexels-mikhail-nilov-9301156.jpg', 'strategy-session'],
  [OFFICE, 'pexels-gabby-k-9490629.jpg', 'team-at-laptop'],
  [OFFICE, 'entrepreneur-busy-analysing-sales.jpg', 'reviewing-reports'],
  [OFFICE, 'pexels-zeal-creative-studios-58866141-33920044.jpg', 'developers-at-work'],
  [OFFICE, 'pexels-kampus-8636605.jpg', 'office-team'],
  [OFFICE, 'pexels-kenneth-chiamaka-ejiofor-2149965804-30879378.jpg', 'public-meeting'],
  [OFFICE, 'pexels-ron-lach-10638075.jpg', 'computer-lab'],
  [OFFICE, 'pexels-domingos-henriques-3418942-17471222.jpg', 'clinic-desk'],
  [OFFICE, 'pexels-gabby-k-9432945.jpg', 'community-group'],
  [OFFICE, 'pexels-rdne-8123786.jpg', 'professional-desk'],
  [OFFICE, 'pexels-gabby-k-9490623.jpg', 'colleagues-laptop'],
  [OFFICE, 'pexels-yankrukov-8199610.jpg', 'mentoring'],
  [OFFICE, 'pexels-divinetechygirl-1181278.jpg', 'reading-laptop'],
  [OFFICE, 'pexels-popoola-bolaji-226044498-12286603.jpg', 'using-phone'],
  [AI, 'chatgpt.jpg', 'ai-monitor'],
  // Pexels / Pixabay downloads (see photo-sources/CREDITS.md)
  ...[
    'manufacturing-inspection', 'farmer-field', 'mine-tunnel', 'shopkeeper', 'construction-tablet',
    'truck-highway', 'clinic-checkup', 'doctors-tablet', 'lecture-hall', 'community-workshop',
    'community-gathering', 'finance-desk', 'engineers-tablet', 'union-buildings', 'finance-meeting', 'service-desk',
  ].map((n) => [STOCK, `${n}.jpg`, n]),
  // Photos supplied by the owner in chat (kept in photo-sources/owner)
  ...[
    'training-planning-board.png', 'consulting-laptop.jpg', 'marketing-success-tree.jpg', 'npo-team-laptop.jpg',
    'lifecycle-team.webp', 'strategy-seo.webp', 'impact-stop-sign.png', 'safety-classroom.jpg', 'skills-phone-campaign.jpg',
    'marketing-goals-tree.webp', 'business-desk.webp', 'doctor-child-patient.jpg', 'coding-team-office.webp',
    'team-geoffrey-benson.webp', 'team-kaniki-mandinda.jpg', 'team-fwamba-mukole.jpg', 'team-shureim-shahid.webp',
    'eye-test-clinic.jpg', 'insight-typing-laptop.webp', 'insight-laptop-handshake.webp', 'insight-website-review.webp',
    'insight-project-cycle.webp', 'insight-ai-code-editor.webp', 'insight-robot-doctor.webp', 'insight-chatbot-diagram.png',
  ].map((f) => [OWNER, f, f.replace(/\.\w+$/, '')]),
]

const sizes = {}
for (const [dir, file, name] of sources) {
  for (const w of [1600, 800]) {
    const out = path.join('public/images', `${name}-${w}.webp`)
    if (fs.existsSync(out) && !process.argv.includes('--force')) continue
    const make = (q, size = w) => sharp(path.join(dir, file)).rotate().resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(out)
    let info = await make(w > 1000 ? 62 : 68)
    // Busy, detailed photos can come out heavy: re-encode until under ~140KB (large) / ~70KB (small).
    for (const q of [52, 44, 38]) { if (info.size <= (w > 1000 ? 140 : 70) * 1024) break; info = await make(q) }
    if (w > 1000 && info.size > 140 * 1024) info = await make(40, 1280) // still heavy: a slightly smaller large version
    console.log(out, `${info.width}x${info.height}`, Math.round(info.size / 1024) + 'KB')
  }
  const meta = await sharp(path.join('public/images', `${name}-800.webp`)).metadata()
  sizes[name] = [meta.width, meta.height]
}
// Width/height of the 800px versions, used to prevent layout shift.
fs.writeFileSync('src/data/image-sizes.json', JSON.stringify(sizes, null, 2))
console.log('image-sizes.json updated')
