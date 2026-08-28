// Простые "профили" по имени — без пароля и почты.
// Каждое имя хранит свой прогресс отдельно в localStorage, поэтому на одном
// устройстве несколько детей могут играть по очереди и не путать друг друга.

const PROFILES_KEY = 'most-dobroty-profiles'
const LAST_NAME_KEY = 'most-dobroty-last-name'

function readProfiles() {
  try {
    return JSON.parse(localStorage.getItem(PROFILES_KEY)) ?? {}
  } catch {
    return {}
  }
}

function writeProfiles(profiles) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles))
  } catch {
    /* приватный режим — просто не сохраняем */
  }
}

export function listProfileNames() {
  return Object.keys(readProfiles()).sort((a, b) => a.localeCompare(b, 'ru'))
}

export function loadProfile(name) {
  if (!name) return null
  return readProfiles()[name] ?? null
}

export function saveProfile(name, data) {
  if (!name) return
  const profiles = readProfiles()
  profiles[name] = { ...data, updatedAt: Date.now() }
  writeProfiles(profiles)
}

export function getLastName() {
  try {
    return localStorage.getItem(LAST_NAME_KEY) ?? ''
  } catch {
    return ''
  }
}

export function setLastName(name) {
  try {
    if (name) localStorage.setItem(LAST_NAME_KEY, name)
    else localStorage.removeItem(LAST_NAME_KEY)
  } catch {
    /* приватный режим */
  }
}
