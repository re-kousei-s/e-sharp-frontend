import { useEffect, useState } from 'react'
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
import { apiFetch } from '../lib/api'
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

export default function HomePage() {
  const navigate = useNavigate()
  const [events, setEvents] = useState<EventSummary[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  // 状態変更ダイアログの対象イベント (null の間はダイアログを閉じている)
  const [statusDialogEvent, setStatusDialogEvent] = useState<EventSummary | null>(null)
  // 画面を開いたときに、イベント一覧を取得する
  useEffect(() => {
    let canceled = false // 取得中に画面を離れた場合は、結果を反映しない
    apiFetch<EventSummary[]>('/events')
      .then((data) => {
        if (!canceled) setEvents(data)
      })
      .catch((error) => {
        if (canceled) return
        console.error(error) // 詳しい内容は、コンソールに出す
        setErrorMessage('イベント一覧の取得に失敗しました。時間をおいて、もう一度お試しください。')
      })
      .finally(() => {
        if (!canceled) setIsLoading(false)
      })
    return () => {
      canceled = true
    }
  }, [])

  // 仮実装: 固定の値でイベントを作成する
  // TODO: イベント新規作成画面への遷移 (navigate('/event/create')) に置き換える
  const createTestEvent = async () => {
    setIsCreating(true)
    setErrorMessage('')
    try {
      const created = await apiFetch<EventSummary>('/events', {
        method: 'POST',
        json: {
          name: `テストイベント ${new Date().toLocaleString('ja-JP')}`,
          floors: [{ name: '1階' }, { name: '2階' }],
        },
      })
      // 同じ ID があれば置き換える (モックは、作成のたびに同じ ID を返すため)
      setEvents((current) => [...current.filter((event) => event.id !== created.id), created])
    } catch (error) {
      console.error(error) // 詳しい内容は、コンソールに出す
      setErrorMessage('イベントの作成に失敗しました。時間をおいて、もう一度お試しください。')
    } finally {
      setIsCreating(false)
    }
  }

  // 状態変更の成功後に、一覧へ反映してダイアログを閉じる (開催中は終了、それ以外は開始した)
  const applyStatusChange = (eventId: string) => {
    setEvents((current) => current.map((event) => (
      event.id === eventId
        ? { ...event, status: event.status === 'ONGOING' ? 'ENDED' : 'ONGOING' }
        : event
    )))
    setStatusDialogEvent(null)
  }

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
          // 一覧の取得中は、取得結果で作成分が上書きされないように押せなくする
          disabled={isLoading || isCreating}
          onClick={() => { void createTestEvent() }}
        />
      </div>

      <TitleComponent title="イベント一覧" />
      <GuideTextComponent text="開催中のイベントの確認や、イベント追加ができます" />

      <div className={styles.content}>
        {isLoading && <p>読み込み中...</p>}
        {errorMessage && <p role="alert">{errorMessage}</p>}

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

      {/* 状態変更ダイアログ */}
      {statusDialogEvent && (
        <DialogComponent
          type="eventState"
          eventStatus={statusDialogEvent.status}
          eventName={statusDialogEvent.name}
          eventId={statusDialogEvent.id}
          onClose={() => { setStatusDialogEvent(null) }}
          onConfirm={applyStatusChange}
        />
      )}
    </>
  )
}
