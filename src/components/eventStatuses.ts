/**
 * イベントの状態ごとの表示定義 (GET /events の status に対応)。
 *
 * - label: 状態ボタンに表示するテキスト
 */
export const EVENT_STATUSES = {
  // 開催前
  NOT_STARTED: { label: '開催前' },
  // 開催中
  ONGOING: { label: '開催中' },
  // 終了
  ENDED: { label: '終了' },
} as const

/** イベントの状態。`NOT_STARTED` (開催前) / `ONGOING` (開催中) / `ENDED` (終了) */
export type EventStatus = keyof typeof EVENT_STATUSES
