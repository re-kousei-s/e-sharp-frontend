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
 * イベントの状態を表示するボタン (幅 73px / 高さ 44px / 角の半径 5px / 内側の枠線 1px)。
 *
 * `inProgress` が true の場合は、背景色がサブカラー、枠線とテキストが白 (#FFF)。
 *
 * `inProgress` が false の場合は、背景色が背景色 (colors.background)、枠線とテキストがサブカラー。
 *
 * テキストは上下左右の中央に配置する。
 *
 * EventListComponent の中に配置して使う。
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
