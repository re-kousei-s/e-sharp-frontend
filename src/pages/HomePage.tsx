import { useState } from 'react'
import { useNavigate } from 'react-router'
import { image } from '../assets/icons'
import DialogComponent from '../components/DialogComponent'
import EventListComponent from '../components/EventListComponent'
import { EVENT_STATUSES, type EventStatus } from '../components/eventStatuses'
import FooterComponent from '../components/FooterComponent'
import GuideTextComponent from '../components/GuideTextComponent'
import IconComponent from '../components/IconComponent'
import RoundButtonComponent from '../components/RoundButtonComponent'
import TitleComponent from '../components/TitleComponent'
import styles from './HomePage.module.css'

// イベント一覧の 1 件分の情報 (GET /events の返り値 EventSummary と同じ形)
type EventSummary = {
  id: string
  name: string
  iconUrl: string | null
  status: EventStatus
  /** このイベントでの自分の役割 */
  role: 'OWNER' | 'CO_HOST'
  startedAt: string | null
  endedAt: string | null
}

// イベントのカードを押したときの遷移先
const eventPath = (id: string) => `/events/${id}/dashboard`

// TODO: API 連携後は、GET /events の返り値に置き換える (返り値に合わせた仮データ)
const EVENTS: EventSummary[] = [
  {
    id: '3f1c9a52-0b7e-4c1d-9d2a-6a1f0e8b7c01',
    name: 'E展_2026後期',
    iconUrl: null,
    status: 'ONGOING',
    role: 'OWNER',
    startedAt: '2026-12-07T09:00:00Z',
    endedAt: null,
  },
  {
    id: '8b2d4e67-5a13-4f0c-8e9b-2c7d1a3f5e02',
    name: '文化祭 2027',
    iconUrl: null,
    status: 'NOT_STARTED',
    role: 'CO_HOST',
    startedAt: null,
    endedAt: null,
  },
  {
    id: 'c47e8f10-92ab-4d36-b5c8-0e1f6a9d3b03',
    name: 'E展_2026前期',
    iconUrl: null,
    status: 'ENDED',
    role: 'OWNER',
    startedAt: '2026-06-20T09:00:00Z',
    endedAt: '2026-06-21T17:00:00Z',
  },
]

// ---- API に繋いだ版 (連携時に、上の EVENTS と HomePage 冒頭の `const events = EVENTS` を置き換える) ----
//
// 1. ファイル先頭の react の import に useEffect を足し、apiFetch の import を追加する
//   import { useEffect, useState } from 'react'
//   import { apiFetch } from '../lib/api'
//
// 2. HomePage の冒頭 (`const events = EVENTS` の代わり) に、次を書く
//   const [events, setEvents] = useState<EventSummary[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [errorMessage, setErrorMessage] = useState('')
//
//   // 画面を開いたときに、イベント一覧を取得する
//   useEffect(() => {
//     let canceled = false // 取得中に画面を離れた場合は、結果を反映しない
//     apiFetch<EventSummary[]>('/events')
//       .then((data) => {
//         if (!canceled) setEvents(data)
//       })
//       .catch((error) => {
//         if (canceled) return
//         console.error(error) // 詳しい内容は、コンソールに出す
//         setErrorMessage('イベント一覧の取得に失敗しました。時間をおいて、もう一度お試しください。')
//       })
//       .finally(() => {
//         if (!canceled) setIsLoading(false)
//       })
//     return () => {
//       canceled = true
//     }
//   }, [])
//
// 3. 一覧の表示部分 (<div className={styles.content}> の中) の前に、取得中・失敗時の表示を足す
//   {isLoading && <p>読み込み中...</p>}
//   {errorMessage && <p role="alert">{errorMessage}</p>}

export default function HomePage() {
  const navigate = useNavigate()
  const events = EVENTS
  // 状態変更ダイアログの対象イベント (null の間はダイアログを閉じている)
  const [statusDialogEvent, setStatusDialogEvent] = useState<EventSummary | null>(null)
  // 開催中 / それ以外 (開催前・終了) の 2 つに分ける
  const inProgressEvents = events.filter((event) => event.status === 'ONGOING')
  const upcomingEvents = events.filter((event) => event.status !== 'ONGOING')

  return (
    <>
      {/* ヘッダー: 設定 / イベント追加 (押下処理は未実装) */}
      <div className={styles.header}>
        <IconComponent src={image.settings} size="large" aria-label="設定"
          // TODO: 設定画面作成時に遷移処理コメント外す・アラート削除
          onClick={() => { alert('設定画面へ') /* navigate("/setting") */ }}
        />
        <RoundButtonComponent src={image.add} aria-label="イベントを追加"
          // TODO: イベント新規作成画面作成時にコメント外す・アラート削除
          onClick={() => { alert('イベント新規作成画面へ') /* navigate('') */} }
        />
      </div>

      <TitleComponent title="イベント一覧" />
      <GuideTextComponent text="開催中のイベントの確認や、イベント追加ができます" />

      <div className={styles.content}>
        {/* 開催中のイベント一覧*/}
        {inProgressEvents.length > 0 && (
          <div className={styles.list}>
            {inProgressEvents.map((event) => (
              <EventListComponent
                key={event.id}
                inProgress
                title={event.name}
                buttonLabel={EVENT_STATUSES[event.status].label}
                // TODO: それぞれの押下処理先実装時に置き換え
                onClick={() => { navigate(eventPath(event.id), { state: { eventName: event.name } }) }}
                onButtonClick={() => { setStatusDialogEvent(event) }}
              />
            ))}
          </div>
        )}

        {/* 開催前のイベント一覧*/}
        {upcomingEvents.length > 0 && (
          <>
            <p className={styles.upcomingHeading}>開催前のイベント</p>
            <div className={styles.list}>
              {upcomingEvents.map((event) => (
                <EventListComponent
                  key={event.id}
                  inProgress={false}
                  title={event.name}
                  buttonLabel={EVENT_STATUSES[event.status].label}
                  // TODO: それぞれの押下処理先実装時に置き換え
                  onClick={() => {alert('イベントダッシュボード画面へ')}/* navigate(eventPath(event.id), { state: { eventName: event.name } }) */ }
                  onButtonClick={() => { setStatusDialogEvent(event) }}
                />

              ))}
            </div>
          </>
        )}
      </div>

      <FooterComponent />

      {/* 状態変更ダイアログ (フッターより手前に表示するため、最後に置く) */}
      {statusDialogEvent && (
        <DialogComponent
          type="eventState"
          eventStatus={statusDialogEvent.status}
          eventName={statusDialogEvent.name}
          onClose={() => { setStatusDialogEvent(null) }}
          // TODO: 状態変更の API 実装時に置き換え
          onConfirm={() => { alert('イベント状態の変更を実行') }}
        />
      )}
    </>
  )
}
