import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { Activity } from '../types'

export function useActivities() {
  const [activities, setActivities] = useLocalStorage<Activity[]>('activities', [])

  const addActivity = useCallback(
    (data: Omit<Activity, 'id' | 'createdAt'>) => {
      const newActivity: Activity = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      setActivities((prev) => [...prev, newActivity])
    },
    [setActivities],
  )

  const updateActivity = useCallback(
    (id: string, data: Partial<Activity>) => {
      setActivities((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)))
    },
    [setActivities],
  )

  const deleteActivity = useCallback(
    (id: string) => {
      setActivities((prev) => prev.filter((a) => a.id !== id))
    },
    [setActivities],
  )

  const activitiesByOshi = useCallback(
    (oshiId: string) => activities.filter((a) => a.oshiId === oshiId),
    [activities],
  )

  const totalSpending = useCallback(
    (oshiId?: string) => {
      const list = oshiId ? activities.filter((a) => a.oshiId === oshiId) : activities
      return list.reduce((sum, a) => sum + (a.amount ?? 0), 0)
    },
    [activities],
  )

  return { activities, addActivity, updateActivity, deleteActivity, activitiesByOshi, totalSpending }
}
