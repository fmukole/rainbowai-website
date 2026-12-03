// Publishes the site to GitHub Pages: https://fmukole.github.io/rainbowai-website/
// Usage: npm run deploy:github
// It builds for the /rainbowai-website/ sub-folder, then pushes dist/ to the gh-pages branch.
// Afterwards, run a normal `npm run build` before deploying anywhere else (e.g. Netlify).
import { execSync } from 'child_process'
import fs from 'fs'

const run = (cmd, opts = {}) => execSync(cmd, { stdio: 'inherit', ...opts })
const env = { ...process.env, BASE_PATH: '/rainbowai-website/', SITE_URL: 'https://fmukole.github.io/rainbowai-website', MSYS_NO_PATHCONV: '1' }

run('npm run build', { env })
fs.writeFileSync('dist/.nojekyll', '')
// Stop Vercel trying to build this branch (it holds finished files, not source).
fs.writeFileSync('dist/vercel.json', JSON.stringify({ git: { deploymentEnabled: false } }))
const remote = execSync('git remote get-url origin').toString().trim()
const opts = { cwd: 'dist' }
fs.rmSync('dist/.git', { recursive: true, force: true })
run('git init -q -b gh-pages', opts)
run('git add -A', opts)
const name = execSync('git config user.name').toString().trim()
const email = execSync('git config user.email').toString().trim()
run(`git -c user.name="${name}" -c user.email="${email}" commit -q -m "Deploy ${new Date().toISOString()}"`, opts)
run(`git push -f ${remote} gh-pages`, opts)
fs.rmSync('dist/.git', { recursive: true, force: true })
// Put the root-domain sitemap back for the next normal build.
run('node scripts/sitemap.mjs')
console.log('\nPushed. Live in a minute or two at https://fmukole.github.io/rainbowai-website/')
