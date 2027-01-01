// Build a file://-safe edition. No server, service worker or network required.
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'
const read = (path) => readFileSync('dist' + path, 'utf8')
const types = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf', '.woff2': 'font/woff2' }
const data = (path) => readFileSync('dist' + path).toString('base64')
const url = (path) => `data:${types[extname(path)]};base64,${data(path)}`
let html = read('/index.html')
const script = read(html.match(/<script[^>]*src="([^"]+)"/)[1])
const css = read(html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"/)[1]).replace(
  /url\(["']?(\/assets\/[^"')]+)["']?\)/g,
  (_, path) => `url(${url(path)})`,
)
const files = {}
for (const file of readdirSync('dist', { recursive: true })) {
  if (!['.pdf', '.webp', '.svg'].includes(extname(file))) continue
  const path = '/' + file.replaceAll('\\', '/')
  files[path] = [types[extname(file)], data(path)]
}
const loader = `const embedded=${JSON.stringify(files)},urls=new Map();
window.atlasResource=path=>{
  if(!urls.has(path)){
    const [type,base64]=embedded[path];
    const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
    urls.set(path,URL.createObjectURL(new Blob([bytes],{type})));
  }
  return urls.get(path);
};`
const notices = read('/notices.txt').replaceAll('--', '—')
html = html
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(/<script[^>]*src=[^>]+><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replaceAll('"/mark.svg"', `"${url('/mark.svg')}"`)
  .replace('"/compass.svg"', `"${url('/compass.svg')}"`)
  .replace(
    '</body>',
    () =>
      `<!-- ${notices} --><script>${loader}</script><script type="module">${script.replaceAll('</script', '<\\/script')}</script></body>`,
  )
mkdirSync('portable', { recursive: true })
writeFileSync('portable/Biblical Earth.html', html)
console.log(`Portable atlas: portable/Biblical Earth.html (${(html.length / 1e6).toFixed(1)} MB)`)
