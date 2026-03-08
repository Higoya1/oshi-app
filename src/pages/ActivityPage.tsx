import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useActivities } from '../hooks/useActivities'
import { useOshi } from '../hooks/useOshi'
import TopBar from '../components/layout/TopBar'
import ActivityList from '../components/activity/ActivityList'
import ActivityForm from '../components/activity/ActivityForm'
import StatsBar from '../components/activity/StatsBar'
import OshiSelector from '../components/oshi/OshiSelector'
import Modal from '../components/ui/Modal'
import type { Activity } from '../types'

export default function ActivityPage() {
  const { activities, addActivity, updateActivity, deleteActivity } = useActivities()
  const { oshis, getOshiById } = useOshi()
  const [filterOshiId, setFilterOshiId] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<Activity | null>(null)

  const filtered = filterOshiId
    ? activities.filter((a) => a.oshiId === filterOshiId)
    : activities

  const today = new Date()
  const thisMonthPrefix = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`
  const thisMonthCount = filtered.filter((a) => a.date.startsWith(thisMonthPrefix)).length
  const spending = filtered.reduce((sum, a) => sum + (a.amount ?? 0), 0)
  const activeOshi = filterOshiId ? getOshiById(filterOshiId) : undefined

  const oshiMap = Object.fromEntries(oshis.map((o) => [o.id, o]))

  function openAdd() {
    setEditTarget(null)
    setModalOpen(true)
  }

  function openEdit(a: Activity) {
    setEditTarget(a)
    setModalOpen(true)
  }

  function handleSubmit(data: Omit<Activity, 'id' | 'createdAt'>) {
    if (editTarget) {
      updateActivity(editTarget.id, data)
    } else {
      addActivity(data)
    }
    setModalOpen(false)
  }

  return (
    <>
      <TopBar title="活動記録" />

      {oshis.length > 0 && (
        <div className="px-4 pt-3">
          <OshiSelector
            oshis={oshis}
            selectedId={filterOshiId}
            onSelect={setFilterOshiId}
          />
        </div>
      )}

      <StatsBar
        total={filtered.length}
        thisMonth={thisMonthCount}
        spending={spending}
        oshiColor={activeOshi?.color}
      />

      <ActivityList
        activities={filtered}
        oshiMap={oshiMap}
        showOshiBadge={filterOshiId === null}
        onEdit={openEdit}
        onDelete={deleteActivity}
      />

      {/* FAB */}
      <button
        onClick={openAdd}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-30 bg-oshi-pink"
        aria-label="活動を記録"
      >
        <Plus size={26} strokeWidth={2.5} className="text-gray-800" />
      </button>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? '活動を編集' : '活動を記録'}
      >
        {oshis.length === 0 ? (
          <p className="text-sm text-gray-500 py-4 text-center">
            まず推し管理ページで推しを登録してください
          </p>
        ) : (
          <ActivityForm
            oshis={oshis}
            initial={editTarget ?? undefined}
            lockedOshiId={filterOshiId ?? undefined}
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
          />
        )}
      </Modal>
    </>
  )
}
