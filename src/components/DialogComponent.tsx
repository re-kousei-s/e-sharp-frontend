import { useState, type ReactNode } from 'react'
import { image } from '../assets/icons'
import { ApiError, apiFetch } from '../lib/api'
import { changeCongestion, CongestionError } from '../lib/congestion'
import { changeStaffCount } from '../lib/staff'
import ButtonBaseComponent from './ButtonBaseComponent'
import CongestionStateComponent from './CongestionStateComponent'
import { CONGESTION_STATES, type CongestionState } from './congestionStates'
import DialogBaseComponent from './DialogBaseComponent'
import IconComponent from './IconComponent'
import type { EventStatus } from './eventStatuses'
import PasscodeInputComponent from './PasscodeInputComponent'
import styles from './DialogComponent.module.css'

// 中身の切り替えや表示に使う値
type ContentProps = {
  eventStatus?: EventStatus
  eventName?: string
  onPasswordChange: (password: string) => void
  onSelectState?: (state: CongestionState) => void
  staffCount: number
  onStaffCountChange: (staffCount: number) => void
}

// スタッフ人数の下限・上限
const STAFF_MIN = 0
const STAFF_MAX = 99

// イベント名の表示欄 (長い名前は末尾を省略する)
const eventNameBox = (eventName?: string) => (
  <div className={styles.eventName}>
    <span className={styles.eventNameText}>{eventName}</span>
  </div>
)

// 各種ダイアログの中身
const CONTENTS = {
  // ---- ホーム画面 (イベント一覧画面) ----
  // イベント状態変更: 開催中は終了、それ以外 (開催前・終了・省略) は開始
  eventState: ({ eventStatus, eventName, onPasswordChange }) => <>
    <p className={styles.heading}>イベントを{eventStatus === 'ONGOING' ? '終了' : '開始'}しますか?</p>
    {eventNameBox(eventName)}
    <p className={styles.note}>
      {eventStatus === 'ONGOING'
        ? '※ イベントを終了しても、カメラとの連携は解除されません。'
        : <>カメラ終了時に使用する4桁のパスワードを設定<br />できます。（任意）</>}
    </p>
    {/* パスワード入力欄は、開始のダイアログだけ */}
    {eventStatus !== 'ONGOING' && <PasscodeInputComponent onChange={onPasswordChange} />}
  </>,
  // イベント削除
  eventDelete: ({ eventName }) => <>
    <p className={styles.heading}>イベントの削除</p>
    {eventNameBox(eventName)}
    <p className={`${styles.note} ${styles.deleteNote}`}>⚠️イベントを削除すると、登録されているカメラの紐付けが解除されます</p>
  </>,

  // ---- イベントダッシュボード画面 ----
  // 混雑状況変更
  congestion: ({ onSelectState }) => (
    <div className={styles.stateList}>
      {(Object.keys(CONGESTION_STATES) as CongestionState[]).map((state) => (
        <CongestionStateComponent key={state} state={state} onClick={() => { onSelectState?.(state) }} />
      ))}
    </div>
  ),
  // スタッフ人数変更
  // スタッフ人数変更: 「−」「+」で 1 人ずつ増減する (0〜99 人)
  staff: ({ staffCount, onStaffCountChange }) => <>
    <p className={styles.heading}>スタッフ人数修正</p>
    <div className={styles.staffCounter}>
      <button
        type="button"
        className={`${styles.staffButton} ${styles.staffDec}`}
        aria-label="減らす"
        disabled={staffCount <= STAFF_MIN}
        onClick={() => { onStaffCountChange(staffCount - 1) }}
      >
        <IconComponent src={image.remove} color="gray" size={20} />
      </button>
      <p className={styles.staffValue} aria-live="polite">
        {staffCount}<span className={styles.staffUnit}>人</span>
      </p>
      <button
        type="button"
        className={`${styles.staffButton} ${styles.staffInc}`}
        aria-label="増やす"
        disabled={staffCount >= STAFF_MAX}
        onClick={() => { onStaffCountChange(staffCount + 1) }}
      >
        <IconComponent src={image.add} color="gray" size={20} />
      </button>
    </div>
  </>,

  // ---- レンタル画面 ----
  // TODO: レンタル申請 (rentalRequest) は後で追加する
} satisfies Record<string, (props: ContentProps) => ReactNode>

export type DialogType = keyof typeof CONTENTS

// 下部の実行ボタン (null の場合は、キャンセル・実行ボタンを表示しない)
const confirmButton = (type: DialogType, eventStatus?: EventStatus) => {
  if (type === 'eventDelete') return { label: 'イベント削除', color: 'delete' } as const
  if (type === 'eventState') {
    return { label: eventStatus === 'ONGOING' ? 'イベント終了' : 'イベント開始', color: 'default' } as const
  }
  if (type === 'staff') return { label: '確定', color: 'default' } as const
  return null
}

// 実行ボタンで呼ぶ API (種類とイベントの状態で決まる。null は呼ぶ API がない)
const apiRequest = (type: DialogType, eventId: string, eventStatus?: EventStatus) => {
  if (type !== 'eventState') {
    // TODO: eventDelete は、削除の API が仕様に追加されたらここに足す
    return null
  }
  return eventStatus === 'ONGOING'
    ? { path: `/events/${eventId}/end`, method: 'POST', action: '終了' }
    : { path: `/events/${eventId}/start`, method: 'POST', action: '開始' }
}

type Props = {
  /**
   * ダイアログの種類
   * `eventState` (イベント状態変更) / `eventDelete` (イベント削除) /
   * `congestion` (混雑状況) / `staff` (スタッフ人数)
   */
  type: DialogType
  /** イベントの状態。`eventState` の中身の切り替えに使う (省略時は開始のダイアログ) */
  eventStatus?: EventStatus
  /** イベント名。`eventState` / `eventDelete` で表示する */
  eventName?: string
  /** 対象イベントの ID。`eventState` / `eventDelete` の API 呼び出しに使う */
  eventId?: string
  /** 現在のスタッフ人数。`staff` のカウンターの初期値 (省略時は 0) */
  staffCount?: number
  /** `staff` で変更の API が成功したときの処理。確定した人数を受け取る */
  onStaffChange?: (staffCount: number) => void
  /** 対象フロアの ID。`congestion` / `staff` の API 呼び出しに使う */
  floorId?: string
  /** 閉じるボタン・キャンセルボタンを押したときの処理 */
  onClose: () => void
  /** 実行ボタンで呼んだ API が成功したときの処理。対象イベントの ID を受け取る */
  onConfirm?: (eventId: string) => void
  /** `congestion` で変更の API が成功したときの処理。選んだ状況を受け取る */
  onSelectState?: (state: CongestionState) => void
}

/**
 * 種類ごとの中身を表示するダイアログ
 *
 * 引数:
 * - type: `eventState` | `eventDelete` | `congestion` | `staff`
 * - eventStatus?: EventStatus
 * - eventName?: string
 * - eventId?: string
 * - floorId?: string
 * - staffCount?: number
 * - onStaffChange?: (staffCount: number) => void
 * - onClose: () => void
 * - onConfirm?: (eventId: string) => void
 * - onSelectState?: (state: CongestionState) => void
 *
 * @example
 * <DialogComponent type="eventState" eventStatus="ONGOING" eventName="イベント名" eventId={イベントID}
 *   onClose={閉じる処理} onConfirm={成功時の処理} />
 */
export default function DialogComponent({ type, eventStatus, eventName, eventId, floorId, staffCount = 0, onStaffChange, onClose, onConfirm, onSelectState }: Props) {
  const [password, setPassword] = useState('')
  const [newStaffCount, setNewStaffCount] = useState(staffCount)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const confirm = confirmButton(type, eventStatus)
  // パスワードは任意だが、入力する場合は 4 桁そろうまで実行できない
  const isPasswordIncomplete = password.length > 0 && password.length < 4

  // 実行中は閉じない (結果を表示できなくなるため)
  const handleClose = () => {
    if (!isSubmitting) onClose()
  }

  // 開始 API はパスワードを受け取らないため、入力値は送らない
  const handleConfirm = async () => {
    if (type === 'staff') {
      await handleStaffConfirm()
      return
    }
    if (!eventId) return
    const request = apiRequest(type, eventId, eventStatus)
    if (!request) {
      setErrorMessage('この操作は、まだ利用できません。')
      return
    }
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      await apiFetch(request.path, { method: request.method })
      onConfirm?.(eventId)
    } catch (error) {
      console.error(error) // 詳しい内容は、コンソールに出す
      setErrorMessage(
        error instanceof ApiError && error.status === 409
          ? `このイベントは${request.action}できない状態です。`
          : `イベントの${request.action}に失敗しました。時間をおいて、もう一度お試しください。`,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // スタッフ人数の確定ボタン: API で変更し、成功したら確定した人数を渡す
  const handleStaffConfirm = async () => {
    if (!floorId) {
      setErrorMessage('対象のフロアが分かりません。')
      return
    }
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      await changeStaffCount(floorId, newStaffCount)
      onStaffChange?.(newStaffCount)
    } catch (error) {
      console.error(error)
      setErrorMessage('スタッフ人数の変更に失敗しました。時間をおいて、もう一度お試しください。')
    } finally {
      setIsSubmitting(false)
    }
  }

  // 混雑状況のボタン: API で変更し、成功したら選んだ状況を渡す
  const handleSelectState = async (state: CongestionState) => {
    if (isSubmitting) return
    if (!eventId || !floorId) {
      setErrorMessage('対象のフロアが分かりません。')
      return
    }
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      await changeCongestion(eventId, floorId, state)
      onSelectState?.(state)
    } catch (error) {
      console.error(error)
      setErrorMessage(
        error instanceof CongestionError
          ? error.message
          : '混雑状況の変更に失敗しました。時間をおいて、もう一度お試しください。',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DialogBaseComponent
      // 混雑状況・スタッフ人数は 256px、イベントの開始・終了・削除は 287px
      width={type === 'congestion' || type === 'staff' ? '256px' : '287px'}
      height="auto"
      onClose={handleClose}
    >
      <div className={styles.content}>{CONTENTS[type]({ eventStatus, eventName, onPasswordChange: setPassword, onSelectState: (state) => { void handleSelectState(state) }, staffCount: newStaffCount, onStaffCountChange: setNewStaffCount })}</div>
      {errorMessage && <p className={styles.error} role="alert">{errorMessage}</p>}
      {confirm && (
        <div className={type === 'staff' ? `${styles.actions} ${styles.actionsStaff}` : styles.actions}>
          {/* スタッフ人数は、確定ボタンだけ (閉じるボタンで取り消せる) */}
          {type !== 'staff' && (
            <ButtonBaseComponent type="cancel" isDialog disabled={isSubmitting} onClick={handleClose}>キャンセル</ButtonBaseComponent>
          )}
          <ButtonBaseComponent type={confirm.color} isDialog height={type === 'staff' ? 35 : undefined} disabled={isPasswordIncomplete || isSubmitting} onClick={() => { void handleConfirm() }}>
            {confirm.label}
          </ButtonBaseComponent>
        </div>
      )}
    </DialogBaseComponent>
  )
}
