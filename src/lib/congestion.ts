import type { CongestionState } from '../components/congestionStates'
import { apiFetch } from './api'

// 混雑状況ごとの人数の範囲 (to は含む)
export type CongestionRanges = Record<CongestionState, { from: number; to: number }>

// 画面にそのまま表示できるメッセージを持つエラー
export class CongestionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CongestionError'
  }
}

// GET /events/{eventId} の返り値のうち、ここで使う項目
type EventDetail = {
  floors: {
    id: string
    congestionThresholds: { mediumFrom: number; highFrom: number } | null
  }[]
}

/**
 * フロアの混雑基準から、混雑状況ごとの人数の範囲を作る
 * TODO: 混雑定義の API が決まったら、ここの取得方法だけを置き換える
 */
export async function fetchCongestionRanges(eventId: string, floorId: string): Promise<CongestionRanges> {
  const event = await apiFetch<EventDetail>(`/events/${eventId}`)
  const floor = event.floors.find((item) => item.id === floorId)
  if (!floor) throw new CongestionError('フロアが見つかりません。')
  if (!floor.congestionThresholds) throw new CongestionError('混雑基準が未設定のため、変更できません。')

  const { mediumFrom, highFrom } = floor.congestionThresholds
  return {
    low: { from: 0, to: mediumFrom - 1 },
    moderate: { from: mediumFrom, to: highFrom - 1 },
    // 混雑には上限がないため、少し混雑と同じ幅を上限とみなす
    high: { from: highFrom, to: highFrom + (highFrom - mediumFrom) - 1 },
  }
}

/**
 * フロアの混雑状況を変更する
 * 選んだ状況の人数範囲の中間値を、フロアの人数として送る (混雑区分はサーバーが判定し直す)
 */
export async function changeCongestion(eventId: string, floorId: string, state: CongestionState): Promise<void> {
  const ranges = await fetchCongestionRanges(eventId, floorId)
  const { from, to } = ranges[state]
  await apiFetch(`/floors/${floorId}/count`, {
    method: 'PUT',
    json: { count: Math.floor((from + to) / 2) },
  })
}
