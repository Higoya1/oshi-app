// ---- Oshi ----
export interface Oshi {
  id: string
  name: string
  group?: string
  color: string
  imageUrl?: string
  notes?: string
  createdAt: string
}

// ---- Activity ----
export type ActivityType =
  | 'concert'
  | 'goods'
  | 'streaming'
  | 'fan_meeting'
  | 'cd_purchase'
  | 'photo'
  | 'other'

export interface Activity {
  id: string
  oshiId: string
  type: ActivityType
  title: string
  date: string
  amount?: number
  venue?: string
  notes?: string
  createdAt: string
}

// ---- Event ----
export type EventType =
  | 'live'
  | 'release'
  | 'fan_meeting'
  | 'stream'
  | 'birthday'
  | 'other'

export interface OshiEvent {
  id: string
  oshiId: string
  type: EventType
  title: string
  date: string
  time?: string
  url?: string
  notes?: string
  createdAt: string
}

// ---- Settings ----
export interface AppSettings {
  activeOshiId: string | null
}

// ---- Oshi preset colors ----
export const OSHI_PRESET_COLORS = [
  { label: 'ピンク',     value: '#FFB7C5' },
  { label: 'レッド',     value: '#FF6B6B' },
  { label: 'オレンジ',   value: '#FFB347' },
  { label: 'イエロー',   value: '#FFD700' },
  { label: 'グリーン',   value: '#98D8C8' },
  { label: 'ミント',     value: '#B5EAD7' },
  { label: 'ブルー',     value: '#87CEEB' },
  { label: 'ネイビー',   value: '#6B7FD4' },
  { label: 'パープル',   value: '#C3A8D1' },
  { label: 'ラベンダー', value: '#C7CEEA' },
  { label: 'ホワイト',   value: '#F5F5F5' },
  { label: 'ブラック',   value: '#2C2C2C' },
]

// ---- Activity type labels ----
export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
  concert:    'ライブ・コンサート',
  goods:      'グッズ購入',
  streaming:  '配信視聴',
  fan_meeting:'ファンミーティング',
  cd_purchase:'CD・音源購入',
  photo:      '写真・チェキ',
  other:      'その他',
}

// ---- Event type labels ----
export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  live:        'ライブ',
  release:     'リリース',
  fan_meeting: 'ファンミ',
  stream:      '配信',
  birthday:    '誕生日',
  other:       'その他',
}
