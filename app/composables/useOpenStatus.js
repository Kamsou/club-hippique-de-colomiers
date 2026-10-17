// Horaires : lundi → samedi, 9h → 19h (heure de Paris)
export const OPEN_HOUR = 9
export const CLOSE_HOUR = 19
export const HOURS_LABEL = `Du lundi au samedi, de ${OPEN_HOUR}h à ${CLOSE_HOUR}h`
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const parisNow = () => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(new Date())
  const get = (type) => parts.find((p) => p.type === type)?.value
  return {
    day: DAYS.indexOf(get('weekday')),
    hours: Number(get('hour')) + Number(get('minute')) / 60
  }
}

const computeStatus = () => {
  const { day, hours } = parisNow()
  const isOpenDay = day !== 0
  const open = isOpenDay && hours >= OPEN_HOUR && hours < CLOSE_HOUR
  // Avancée dans la journée d'ouverture, de 0 (9h) à 1 (19h) : la frise reste vide quand le club est fermé
  const progress = open ? (hours - OPEN_HOUR) / (CLOSE_HOUR - OPEN_HOUR) : 0
  const base = { day, progress, open }

  if (open) return { ...base, label: `Ouvert · jusqu'à ${CLOSE_HOUR}h` }
  if (isOpenDay && hours < OPEN_HOUR) return { ...base, label: `Fermé · ouvre à ${OPEN_HOUR}h` }
  if (day === 6 || day === 0) return { ...base, label: `Fermé · ouvre lundi ${OPEN_HOUR}h` }
  return { ...base, label: `Fermé · ouvre demain ${OPEN_HOUR}h` }
}

// Un seul état et une seule minuterie pour toute la page : le hero et le contact affichent toujours la même chose
let timer = null
let users = 0

export const useOpenStatus = () => {
  const status = useState('open-status', () => null)

  onMounted(() => {
    if (users++ > 0) return
    const update = () => { status.value = computeStatus() }
    update()
    timer = setInterval(update, 60_000)
  })

  onUnmounted(() => {
    if (--users > 0) return
    clearInterval(timer)
    timer = null
  })

  return status
}
