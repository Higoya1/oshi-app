import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useOshi } from '../hooks/useOshi'
import { useActivities } from '../hooks/useActivities'
import TopBar from '../components/layout/TopBar'
import OshiGrid from '../components/oshi/OshiGrid'
import OshiForm from '../components/oshi/OshiForm'
import Modal from '../components/ui/Modal'
import type { Oshi } from '../types'

export default function OshiPage() {
  const { oshis, addOshi, updateOshi, deleteOshi } = useOshi()
  const { activitiesByOshi, totalSpending } = useActivities()
  const [modalOpen, setModalOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<Oshi | null>(null)

  function openAdd() {
    setEditTarget(null)
    setModalOpen(true)
  }

  function openEdit(oshi: Oshi) {
    setEditTarget(oshi)
    setModalOpen(true)
  }

  function handleSubmit(data: Omit<Oshi, 'id' | 'createdAt'>) {
    if (editTarget) {
      updateOshi(editTarget.id, data)
    } else {
      addOshi(data)
    }
    setModalOpen(false)
  }

  return (
    <>
      <TopBar title="推し管理" subtitle={`${oshis.length}人の推しを登録中`} />

      <OshiGrid
        oshis={oshis}
        getActivityCount={(id) => activitiesByOshi(id).length}
        getTotalSpending={(id) => totalSpending(id)}
        onEdit={openEdit}
        onDelete={deleteOshi}
      />

      {/* FAB */}
      <button
        onClick={openAdd}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-30"
        style={{ backgroundColor: '#FFB7C5' }}
        aria-label="推しを追加"
      >
        <Plus size={26} strokeWidth={2.5} className="text-gray-800" />
      </button>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? '推しを編集' : '推しを登録'}
      >
        <OshiForm
          initial={editTarget ?? undefined}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </>
  )
}
