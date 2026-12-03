// Runs after the build: Netlify serves /404.html for unknown URLs.
import fs from 'fs'
if (fs.existsSync('dist/404/index.html')) {
  fs.copyFileSync('dist/404/index.html', 'dist/404.html')
  console.log('404.html written')
}
