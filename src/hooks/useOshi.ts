import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { storageGet, storageSet } from '../utils/storage'
import type { Oshi } from '../types'

export function useOshi() {
  const [oshis, setOshis] = useLocalStorage<Oshi[]>('oshis', [])

  const addOshi = useCallback(
    (data: Omit<Oshi, 'id' | 'createdAt'>) => {
      const newOshi: Oshi = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      setOshis((prev) => [...prev, newOshi])
    },
    [setOshis],
  )

  const updateOshi = useCallback(
    (id: string, data: Partial<Oshi>) => {
      setOshis((prev) => prev.map((o) => (o.id === id ? { ...o, ...data } : o)))
    },
    [setOshis],
  )

  const deleteOshi = useCallback(
    (id: string) => {
      // Cascade delete activities and events
      const activities = storageGet<{ oshiId: string }[]>('activities', [])
      storageSet('activities', activities.filter((a) => a.oshiId !== id))
      const events = storageGet<{ oshiId: string }[]>('events', [])
      storageSet('events', events.filter((e) => e.oshiId !== id))
      setOshis((prev) => prev.filter((o) => o.id !== id))
    },
    [setOshis],
  )

  const getOshiById = useCallback(
    (id: string) => oshis.find((o) => o.id === id),
    [oshis],
  )

  return { oshis, addOshi, updateOshi, deleteOshi, getOshiById }
}
