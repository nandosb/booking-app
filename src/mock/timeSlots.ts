export interface TimeSlot {
  id: string
  time: string
  available: boolean
}

const slotTemplates: Record<string, string[]> = {
  degustacion: ['13:00', '13:30', '14:00', '20:00', '20:30', '21:00', '21:30'],
  carta: ['13:00', '13:30', '14:00', '14:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
  brunch: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30'],
  especial: ['20:00', '20:30', '21:00'],
}

function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return s / 2147483647
  }
}

export function getTimeSlotsForDate(dateIso: string, serviceId: string): TimeSlot[] {
  const templates = slotTemplates[serviceId] ?? slotTemplates['carta']
  const seed = dateIso.split('-').map(Number).reduce((a, b) => a * 31 + b, 0)
  const rng = seededRandom(seed)

  return templates.map((time) => ({
    id: `${dateIso}-${serviceId}-${time}`,
    time,
    available: rng() > 0.3,
  }))
}

export function getAdjacentDaySlots(dateIso: string, serviceId: string): { date: string; slots: TimeSlot[] }[] {
  const d = new Date(dateIso + 'T00:00:00')
  const results: { date: string; slots: TimeSlot[] }[] = []

  for (const offset of [-1, 1]) {
    const adj = new Date(d)
    adj.setDate(d.getDate() + offset)
    if (adj.getDay() === 0) continue
    const iso = adj.toISOString().split('T')[0]
    const slots = getTimeSlotsForDate(iso, serviceId).filter((s) => s.available)
    if (slots.length > 0) {
      results.push({ date: iso, slots })
    }
  }

  return results
}
