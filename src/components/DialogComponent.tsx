import { useState, type ReactNode } from 'react'
import ButtonBaseComponent from './ButtonBaseComponent'
import DialogBaseComponent from './DialogBaseComponent'
import type { EventStatus } from './eventStatuses'
import PasscodeInputComponent from './PasscodeInputComponent'
import styles from './DialogComponent.module.css'

// 中身の切り替えや表示に使う値
type ContentProps = {
  eventStatus?: EventStatus
  eventName?: string
  onPasswordChange: (password: string) => void
}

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
  congestion: () => <>
    <p className={styles.heading}>混雑状況の変更</p>
  </>,
  // スタッフ人数変更
  staff: () => <>
    <p className={styles.heading}>スタッフ人数の変更</p>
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
  return null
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
  /** 閉じるボタン・キャンセルボタンを押したときの処理 */
  onClose: () => void
  /**
   * 実行ボタンを押したときの処理。`eventState` / `eventDelete` で使う
   * 開始のダイアログでは、入力されたパスワード (4 桁。未入力は空文字) を受け取る
   */
  onConfirm?: (password: string) => void
}

/**
 * 種類ごとの中身を表示するダイアログ
 *
 * 引数:
 * - type: `eventState` | `eventDelete` | `congestion` | `staff`
 * - eventStatus?: EventStatus
 * - eventName?: string
 * - onClose: () => void
 * - onConfirm?: (password: string) => void
 *
 * @example
 * <DialogComponent type="eventState" eventStatus="ONGOING" eventName="イベント名" onClose={閉じる処理} />
 */
export default function DialogComponent({ type, eventStatus, eventName, onClose, onConfirm }: Props) {
  const [password, setPassword] = useState('')
  const confirm = confirmButton(type, eventStatus)
  // パスワードは任意だが、入力する場合は 4 桁そろうまで実行できない
  const isPasswordIncomplete = password.length > 0 && password.length < 4

  return (
    <DialogBaseComponent
      width="287px"
      // 下部にボタンがあるダイアログ (開始・終了・削除) は、中身に合わせた高さにする
      height={confirm ? 'auto' : '233px'}
      onClose={onClose}
    >
      <div className={styles.content}>{CONTENTS[type]({ eventStatus, eventName, onPasswordChange: setPassword })}</div>
      {confirm && (
        <div className={styles.actions}>
          <ButtonBaseComponent type="cancel" isDialog onClick={onClose}>キャンセル</ButtonBaseComponent>
          <ButtonBaseComponent type={confirm.color} isDialog disabled={isPasswordIncomplete} onClick={() => { onConfirm?.(password) }}>
            {confirm.label}
          </ButtonBaseComponent>
        </div>
      )}
    </DialogBaseComponent>
  )
}
