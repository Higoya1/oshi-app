import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useEvents } from '../hooks/useEvents'
import { useOshi } from '../hooks/useOshi'
import TopBar from '../components/layout/TopBar'
import CalendarGrid from '../components/calendar/CalendarGrid'
import EventList from '../components/calendar/EventList'
import EventForm from '../components/calendar/EventForm'
import Modal from '../components/ui/Modal'
import type { OshiEvent } from '../types'
import { toDateString } from '../utils/dateUtils'

export default function CalendarPage() {
  const { events, addEvent, updateEvent, deleteEvent, eventsForMonth, upcomingEvents } = useEvents()
  const { oshis } = useOshi()

  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth() + 1)
  const [selectedDate, setSelectedDate] = useState<string | null>(toDateString(today))
  const [modalOpen, setModalOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<OshiEvent | null>(null)

  const oshiMap = Object.fromEntries(oshis.map((o) => [o.id, o]))
  const monthEvents = eventsForMonth(year, month)
  const upcoming = upcomingEvents(15)

  const selectedEvents = selectedDate
    ? events.filter((e) => e.date === selectedDate).sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''))
    : []

  function prevMonth() {
    if (month === 1) { setYear(y => y - 1); setMonth(12) }
    else setMonth(m => m - 1)
  }

  function nextMonth() {
    if (month === 12) { setYear(y => y + 1); setMonth(1) }
    else setMonth(m => m + 1)
  }

  function openAdd() {
    setEditTarget(null)
    setModalOpen(true)
  }

  function openEdit(e: OshiEvent) {
    setEditTarget(e)
    setModalOpen(true)
  }

  function handleSubmit(data: Omit<OshiEvent, 'id' | 'createdAt'>) {
    if (editTarget) {
      updateEvent(editTarget.id, data)
    } else {
      addEvent(data)
    }
    setModalOpen(false)
  }

  return (
    <>
      <TopBar title="イベントカレンダー" />

      <div className="pt-4 pb-4 flex flex-col gap-4">
        <CalendarGrid
          year={year}
          month={month}
          events={monthEvents}
          oshiMap={oshiMap}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onPrev={prevMonth}
          onNext={nextMonth}
        />

        {selectedDate && (
          <div className="mx-4 bg-white rounded-2xl shadow-card overflow-hidden">
            <EventList
              events={selectedEvents}
              oshiMap={oshiMap}
              title={`${selectedDate.replace(/-/g, '/')} のイベント`}
              emptyMessage="この日のイベントはありません"
              onEdit={openEdit}
              onDelete={deleteEvent}
            />
          </div>
        )}

        <div className="mx-4 bg-white rounded-2xl shadow-card overflow-hidden">
          <EventList
            events={upcoming}
            oshiMap={oshiMap}
            title="今後のイベント"
            emptyMessage="予定されているイベントはありません"
            onEdit={openEdit}
            onDelete={deleteEvent}
          />
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={openAdd}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-30 bg-oshi-pink"
        aria-label="イベントを追加"
      >
        <Plus size={26} strokeWidth={2.5} className="text-gray-800" />
      </button>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? 'イベントを編集' : 'イベントを登録'}
      >
        {oshis.length === 0 ? (
          <p className="text-sm text-gray-500 py-4 text-center">
            まず推し管理ページで推しを登録してください
          </p>
        ) : (
          <EventForm
            oshis={oshis}
            initial={editTarget ?? undefined}
            initialDate={selectedDate ?? undefined}
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
          />
        )}
      </Modal>
    </>
  )
}
