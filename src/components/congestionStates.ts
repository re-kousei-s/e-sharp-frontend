import { image } from '../assets/icons'

/**
 * 混雑状況ごとの表示定義。
 *
 * - label: 表示するテキスト
 * - icon: アイコン
 * - color: 枠線とアイコンの色
 * - background: 背景色
 */
export const CONGESTION_STATES = {
  // 空いてる
  low: { label: '今が狙い目', icon: image.circle, color: '#6FAF8A', background: '#EEF6F0' },
  // 少し混雑
  moderate: { label: '混み始め', icon: image.triangle, color: '#D9AC55', background: '#FFF7E8' },
  // 混雑
  high: { label: '今は避けよう', icon: image.close, color: '#C97575', background: '#FBEFEF' },
} as const

/** 混雑状況。`'low'` (空いてる) / `'moderate'` (少し混雑) / `'high'` (混雑) */
export type CongestionState = keyof typeof CONGESTION_STATES
