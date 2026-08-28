import { useCallback, useEffect, useRef, useState } from 'react'

// Озвучка реплик.
// 1) Сначала пробуем настоящую запись: public/audio/<id>-ru.mp3 и <id>-kk.mp3.
//    Если файл записан — играет живой голос (это лучший вариант для защиты проекта).
// 2) Если записи нет — читает синтезатор речи браузера.
//    Казахский голос есть не на всех устройствах, поэтому мы честно об этом предупреждаем.

const AUDIO_DIR = `${import.meta.env.BASE_URL}audio/`

export function useSpeech() {
  const [voices, setVoices] = useState([])
  const [speakingId, setSpeakingId] = useState(null)
  const audioRef = useRef(null)
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    if (!supported) return
    const load = () => setVoices(window.speechSynthesis.getVoices())
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [supported])

  const hasKazakhVoice = voices.some((v) => v.lang?.toLowerCase().startsWith('kk'))

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (supported) window.speechSynthesis.cancel()
    setSpeakingId(null)
  }, [supported])

  useEffect(() => stop, [stop])

  const pickVoice = useCallback(
    (lang) => {
      const want = lang === 'kk' ? ['kk', 'ru', 'tr'] : ['ru']
      for (const prefix of want) {
        const v = voices.find((x) => x.lang?.toLowerCase().startsWith(prefix))
        if (v) return v
      }
      return null
    },
    [voices],
  )

  const speak = useCallback(
    ({ id, text, lang, rate = 1 }) => {
      stop()
      const token = `${id}-${lang}`
      setSpeakingId(token)

      const fallbackToTts = () => {
        if (!supported) {
          setSpeakingId(null)
          return
        }
        const u = new SpeechSynthesisUtterance(text)
        const voice = pickVoice(lang)
        if (voice) u.voice = voice
        u.lang = voice?.lang || (lang === 'kk' ? 'kk-KZ' : 'ru-RU')
        u.rate = rate * (lang === 'kk' ? 0.92 : 0.95)
        u.pitch = 1.05
        u.onend = () => setSpeakingId(null)
        u.onerror = () => setSpeakingId(null)
        window.speechSynthesis.speak(u)
      }

      // Пробуем записанный файл
      const audio = new Audio(`${AUDIO_DIR}${id}-${lang}.mp3`)
      audio.playbackRate = rate
      audio.onended = () => setSpeakingId(null)
      audio.onerror = () => {
        audioRef.current = null
        fallbackToTts()
      }
      audioRef.current = audio
      audio.play().catch(() => {
        audioRef.current = null
        fallbackToTts()
      })
    },
    [pickVoice, stop, supported],
  )

  return { speak, stop, speakingId, supported, hasKazakhVoice }
}
