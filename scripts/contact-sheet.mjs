import sharp from 'sharp'; import fs from 'fs'; import path from 'path'
const dir = process.argv[2], out = process.argv[3]
const files = fs.readdirSync(dir).filter(f => !f.startsWith('._') && /\.(jpe?g|png|webp)$/i.test(f))
const W=220,H=150,cols=8, rows=Math.ceil(files.length/cols)
const comps=[]
for (const [i,f] of files.entries()) {
  try {
    const buf = await sharp(path.join(dir,f)).resize(W,H,{fit:'cover'}).jpeg().toBuffer()
    comps.push({input:buf,left:(i%cols)*W,top:Math.floor(i/cols)*(H+20)})
    const svg = Buffer.from(`<svg width="${W}" height="20"><rect width="100%" height="100%" fill="white"/><text x="2" y="14" font-size="11" font-family="Arial">${i} ${f.slice(0,30).replace(/[&<>"]/g,'')}</text></svg>`)
    comps.push({input:svg,left:(i%cols)*W,top:Math.floor(i/cols)*(H+20)+H})
    console.log(i,f)
  } catch(e){ console.log('ERR',f,e.message) }
}
await sharp({create:{width:cols*W,height:rows*(H+20),channels:3,background:'#fff'}}).composite(comps).jpeg({quality:75}).toFile(out)
