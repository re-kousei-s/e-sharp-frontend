import type { MouseEventHandler } from 'react'
import styles from './EventStateButtonComponent.module.css'

type Props = {
  /** ボタン内に表示するテキスト */
  label: string
  /** 開催中かどうか (EventListComponent の inProgress を渡す) */
  inProgress: boolean
  /** クリックしたときの処理 (ダイアログ展開を予定) */
  onClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * イベントの状態変更ボタン
 *
 * EventListComponent の中に配置
 *
 * 引数:
 * - label: string
 * - inProgress: boolean
 * - onClick?: MouseEventHandler<HTMLButtonElement>
 *
 * @example
 * <EventStateButtonComponent label="表示テキスト" inProgress onClick={クリックイベント} />
 */
export default function EventStateButtonComponent({ label, inProgress, onClick }: Props) {
  const variant = inProgress ? styles.inProgress : styles.notInProgress

  return (
    <button type="button" className={`${styles.button} ${variant}`} onClick={onClick}>
      {label}
    </button>
  )
}
