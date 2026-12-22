// Redraws the sample pictures and the link preview image in public/ from the HTML in this folder.
// Run: node scripts/visuals/render.mjs   (needs Microsoft Edge or Google Chrome; set BROWSER to use another path)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(here, '../../public')
// sharp comes with Next.js
const sharp = createRequire(createRequire(import.meta.url).resolve('next/package.json'))('sharp')
const browser = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'
].find(file => file && existsSync(file))
if (!browser) throw new Error('No browser found: set BROWSER to its path')

const tmp = mkdtempSync(path.join(tmpdir(), 'visuals-'))
const shot = async (name, width, height) => {
  const file = path.join(tmp, `${name}.png`)
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${path.join(tmp, 'profile')}`, `--window-size=${width},${height}`, '--virtual-time-budget=3000', `--screenshot=${file}`, pathToFileURL(path.join(here, `${name}.html`)).href], { stdio: 'ignore', timeout: 40000 })
  // Edge can return before the picture is written
  let size = -1
  for (let i = 0; i < 60; i++) {
    const now = existsSync(file) ? statSync(file).size : 0
    if (now > 0 && now === size) break
    size = now
    await wait(250)
  }
  return sharp(file)
}

await (await shot('scanner', 1440, 900)).webp({ quality: 86 }).toFile(path.join(out, 'scanner-sample.webp'))
await (await shot('chat', 1440, 900)).webp({ quality: 86 }).toFile(path.join(out, 'chat-sample.webp'))
await (await shot('og', 1200, 630)).jpeg({ quality: 88 }).toFile(path.join(out, 'og.jpg'))
try {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 })
} catch {}
