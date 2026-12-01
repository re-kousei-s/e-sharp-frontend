import type { CSSProperties, MouseEventHandler } from 'react'
import { CONGESTION_STATES, type CongestionState } from './congestionStates'
import IconComponent from './IconComponent'
import styles from './CongestionStateComponent.module.css'

type Props = {
  /** 混雑状況。`low` (空いてる) / `moderate` (少し混雑) / `high` (混雑) */
  state: CongestionState
  /** 押下したときの処理 */
  onClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * イベントの混雑状況を表示するボタン (幅 182px / 高さ 53px)。
 *
 * 左端にアイコン、その 20px 右にテキストを配置する。
 *
 * アイコン・テキスト・背景色・アイコンと枠線の色は、`state` で切り替わる (定義は congestionStates.ts)。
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
 * <CongestionStateComponent state="low / moderate / high" onClick={クリックイベント} />
 */
export default function CongestionStateComponent({ state, onClick }: Props) {
  const { label, icon, color, background } = CONGESTION_STATES[state]
  const style = { '--state-color': color, '--state-background': background } as CSSProperties

  return (
    <button type="button" className={styles.state} style={style} onClick={onClick}>
      <IconComponent src={icon} color={state} size="medium" />
      <span className={styles.text}>{label}</span>
    </button>
  )
}
