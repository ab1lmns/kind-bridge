// Фоны локаций. Файлы лежат в src/assets/scenes/ и подхватываются автоматически:
// достаточно положить туда forest.jpg — и он появится в игре.
const files = import.meta.glob('./assets/scenes/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

const byName = {}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop().replace(/\.\w+$/, '')
  byName[name] = url
}

export function sceneBg(id) {
  return byName[id] ?? null
}
