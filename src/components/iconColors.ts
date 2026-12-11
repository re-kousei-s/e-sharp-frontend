import { colors } from '../styles/colors'
import { CONGESTION_STATES } from './congestionStates'

/** アイコンに指定できる色の名前 */
export type IconColor = 'sub' | 'gray' | 'main' | 'text' | 'cancel' | 'title' | 'white' | 'low' | 'moderate' | 'high'

/** 色の名前と実際の色の対応 */
export const ICON_COLORS: Record<IconColor, string> = {
  sub: colors.sub,
  gray: '#A5A5A5',
  main: colors.main,
  text: colors.text,
  cancel: '#B36464',
  title: colors.title,
  white: '#FFF',
  // 混雑状況 (空いてる / 少し混雑 / 混雑)
  low: CONGESTION_STATES.low.color,
  moderate: CONGESTION_STATES.moderate.color,
  high: CONGESTION_STATES.high.color,
}
