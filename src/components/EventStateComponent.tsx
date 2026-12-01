import type { CSSProperties, MouseEventHandler } from 'react'
import { image } from '../assets/icons'
import { ICON_COLORS } from './iconColors'
import IconComponent from './IconComponent'
import styles from './EventStateComponent.module.css'

// state ごとのアイコンとテキスト (アイコンと枠線の色は iconColors.ts の同名の色、背景色は CSS で指定)
const STATES = {
  low: { src: image.circle, text: '今が狙い目' },
  moderate: { src: image.triangle, text: '混み始め' },
  high: { src: image.close, text: '今は避けよう' },
} as const

type Props = {
  /** 混雑状況。`'low'` (空いてる) / `'moderate'` (少し混雑) / `'high'` (混雑) */
  state: keyof typeof STATES
  /** 押下したときの処理 */
  onClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * イベントの混雑状況を表示するボタン (幅 182px / 高さ 53px)。
 *
 * 左端にアイコン、その 20px 右にテキストを配置する。
 *
 * アイコン・テキスト・背景色・アイコンと枠線の色は、`state` で切り替わる。
 *
 * - `low` (空いてる): 緑の丸「今が狙い目」
 * - `moderate` (少し混雑): 黄の三角「混み始め」
 * - `high` (混雑): 赤のバツ「今は避けよう」
 *
 * 押下時の処理は、`onClick` で呼び出し側が指定する。
 *
 * 引数:
 * - state: 'low' | 'moderate' | 'high'
 * - onClick?: MouseEventHandler<HTMLButtonElement>
 *
 * @example
 * <EventStateComponent state="low / moderate / high" onClick={クリックイベント} />
 */
export default function EventStateComponent({ state, onClick }: Props) {
  const { src, text } = STATES[state]
  // 枠線の色はアイコンの色と同じ値を使う
  const style = { '--state-color': ICON_COLORS[state] } as CSSProperties

  return (
    <button type="button" className={`${styles.state} ${styles[state]}`} style={style} onClick={onClick}>
      <IconComponent src={src} color={state} size="medium" />
      <span className={styles.text}>{text}</span>
    </button>
  )
}
