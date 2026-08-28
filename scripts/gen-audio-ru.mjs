// Озвучивает все русские реплики из src/data/content.js голосом ElevenLabs
// и кладёт mp3 в public/audio/<id>-ru.mp3 — их подхватит useSpeech.js.
//
// Запуск: node scripts/gen-audio-ru.mjs
// Нужен ELEVENLABS_API_KEY в .env (в корне проекта).

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// Простой .env-парсер, без внешних зависимостей
const envPath = path.join(root, '.env')
const env = Object.fromEntries(
  readFileSync(envPath, 'utf8')
    .split('\n')
    .filter((l) => l.includes('='))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()]
    }),
)

const API_KEY = env.ELEVENLABS_API_KEY
if (!API_KEY) throw new Error('ELEVENLABS_API_KEY не найден в .env')

const VOICE_ID = 'pqHfZKP75CvOlQylNhV4' // Bill

const { EXAMPLES } = await import(path.join(root, 'src/data/content.js'))
const plain = (segs) => segs.map((s) => s.t).join('')

const outDir = path.join(root, 'public/audio')
mkdirSync(outDir, { recursive: true })

for (const ex of EXAMPLES) {
  const text = plain(ex.ru)
  const file = path.join(outDir, `${ex.id}-ru.mp3`)
  process.stdout.write(`${ex.id}-ru.mp3 … `)

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2' }),
  })

  if (!res.ok) {
    const err = await res.text()
    console.log(`ОШИБКА ${res.status}: ${err}`)
    continue
  }

  const buf = Buffer.from(await res.arrayBuffer())
  writeFileSync(file, buf)
  console.log(`готово (${(buf.length / 1024).toFixed(0)} КБ)`)
}

console.log('\nГотово. Файлы лежат в public/audio/.')
