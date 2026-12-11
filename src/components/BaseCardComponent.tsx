import type { MouseEventHandler, ReactNode } from 'react'
import styles from './BaseCardComponent.module.css'

type Props = {
  /** 背景色。`sub` (サブカラー) / `white` (#fff・枠線あり)。省略時は `white` */
  color?: 'sub' | 'white'
  /** カード全体を押したときの処理。指定するとカーソルが押せる形になる */
  onClick?: MouseEventHandler<HTMLDivElement>
  /** カード内に表示する内容 */
  children?: ReactNode
}

/**
 * 土台となるカード
 *
 * 背景色はサブカラー / 白(デフォルト)の2種類(`color` で切り替え)
 *
 * 引数:
 * - color?: 'sub' | 'white'
 * - onClick?: MouseEventHandler<HTMLDivElement>
 * - children?: ReactNode
 *
 * @example
 * <BaseCardComponent color="sub">カードの内容</BaseCardComponent>
 * <BaseCardComponent onClick={クリックイベント}>カードの内容</BaseCardComponent>
 */
export default function BaseCardComponent({
  color = 'white',
  onClick,
  children,
}: Props) {
  const className = `${styles.card} ${styles[color]}${onClick ? ` ${styles.clickable}` : ''}`

  return (
    <div className={className} onClick={onClick}>
      {children}
    </div>
  )
}
