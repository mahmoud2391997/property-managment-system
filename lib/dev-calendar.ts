const pad = (value: number) => String(value).padStart(2, '0')

function formatDateKey (date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function getDevCalendarChips (from: string, to: string) {
  const start = new Date(from)
  const end = new Date(to)
  const fallbackStart = Number.isNaN(start.getTime()) ? new Date() : start
  const fallbackEnd = Number.isNaN(end.getTime()) ? fallbackStart : end

  const year = fallbackStart.getFullYear()
  const month = fallbackStart.getMonth()

  const chips: Record<string, unknown[]> = {}
  const addChip = (day: number, chip: Record<string, unknown>) => {
    const date = new Date(year, month, day)
    if (date < fallbackStart || date > fallbackEnd) return
    chips[formatDateKey(date)] = [...(chips[formatDateKey(date)] || []), chip]
  }

  addChip(5, { type: 'payment', count: 2, total: 4300, label: 'rent due', status: 'due', date: formatDateKey(new Date(year, month, 5)) })
  addChip(12, { type: 'expense', count: 1, total: 1200, label: 'expense due', status: 'due', date: formatDateKey(new Date(year, month, 12)) })
  addChip(18, { type: 'task', count: 1, label: 'task due', date: formatDateKey(new Date(year, month, 18)) })
  addChip(25, { type: 'manual_event', count: 1, label: 'inspection', date: formatDateKey(new Date(year, month, 25)) })

  return chips
}

export function getDevCalendarEvents (date: string) {
  return [
    {
      id: 'demo-event-1',
      title: 'Property inspection',
      timestamp: `${date}T10:00:00.000Z`,
      duration_minutes: 60,
      description: 'Routine inspection for unit A-101.',
      is_for_all_staff: true,
      created_by: 'demo-staff-id',
      calendar_event_attendees: []
    },
    {
      id: 'demo-event-2',
      title: 'Owner check-in call',
      timestamp: `${date}T15:30:00.000Z`,
      duration_minutes: 30,
      description: 'Monthly catch-up with property owner.',
      is_for_all_staff: false,
      created_by: 'demo-staff-id',
      calendar_event_attendees: []
    }
  ]
}

export function getDevCalendarEvent (id: string) {
  const date = new Date().toISOString().slice(0, 10)
  return getDevCalendarEvents(date).find(event => event.id === id) || getDevCalendarEvents(date)[0]
}
