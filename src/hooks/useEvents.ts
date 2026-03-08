import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { OshiEvent } from '../types'

export function useEvents() {
  const [events, setEvents] = useLocalStorage<OshiEvent[]>('events', [])

  const addEvent = useCallback(
    (data: Omit<OshiEvent, 'id' | 'createdAt'>) => {
      const newEvent: OshiEvent = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      setEvents((prev) => [...prev, newEvent])
    },
    [setEvents],
  )

  const updateEvent = useCallback(
    (id: string, data: Partial<OshiEvent>) => {
      setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)))
    },
    [setEvents],
  )

  const deleteEvent = useCallback(
    (id: string) => {
      setEvents((prev) => prev.filter((e) => e.id !== id))
    },
    [setEvents],
  )

  const eventsForMonth = useCallback(
    (year: number, month: number) => {
      const prefix = `${year}-${String(month).padStart(2, '0')}`
      return events.filter((e) => e.date.startsWith(prefix))
    },
    [events],
  )

  const upcomingEvents = useCallback(
    (limit = 10) => {
      const today = new Date().toISOString().slice(0, 10)
      return events
        .filter((e) => e.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, limit)
    },
    [events],
  )

  return { events, addEvent, updateEvent, deleteEvent, eventsForMonth, upcomingEvents }
}
