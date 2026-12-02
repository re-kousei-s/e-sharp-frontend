import type { ReactNode } from 'react'
import styles from './BaseCardComponent.module.css'

type Props = {
  /** 背景色。`sub` (サブカラー) / `white` (#fff・枠線あり)。省略時は `white` */
  color?: 'sub' | 'white'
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
 * - children?: ReactNode
 *
 * @example
 * <BaseCardComponent color="sub">カードの内容</BaseCardComponent>
 */
export default function BaseCardComponent({
  color = 'white',
  children,
}: Props) {
  const className = `${styles.card} ${styles[color]}`

  return <div className={className}>{children}</div>
}
