import { getFirebaseAuth } from './firebase'

/** API のエラーレスポンス (application/problem+json) の中身 */
export type ProblemDetail = {
  type: string
  title: string
  status: number
  code: string
  detail?: string
}

/**
 * API がエラー (4xx / 5xx) を返したときに投げるエラー。
 *
 * - status: HTTP ステータス
 * - code: API のエラーコード (例: FLOOR_NOT_FOUND)。取得できない場合は空文字
 * - problem: エラーレスポンスの中身。取得できない場合は undefined
 */
export class ApiError extends Error {
  status: number
  code: string
  problem?: ProblemDetail

  constructor(status: number, problem?: ProblemDetail) {
    super(problem?.title ?? `API エラー (${status})`)
    this.name = 'ApiError'
    this.status = status
    this.code = problem?.code ?? ''
    this.problem = problem
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  /** リクエストボディ。JSON に変換して送る (Content-Type も自動で付ける) */
  json?: unknown
  /** false にすると、認証なしで呼ぶ (ログインしていなくても使える API 用)。省略時は true */
  auth?: boolean
}

/** 接続先 (VITE_API_BASE_URL) と path をつなげる */
function buildUrl(path: string): string {
  const base = import.meta.env.VITE_API_BASE_URL
  if (!base) {
    throw new Error('API の接続先が未設定です: VITE_API_BASE_URL')
  }
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`
}

/**
 * API を呼び出す。
 *
 * 接続先は、環境変数 `VITE_API_BASE_URL` から読む。
 *
 * 認証ありの場合は、送る直前に Firebase の `getIdToken` で最新の ID トークン (JWT) を取得し、
 * `Authorization: Bearer <トークン>` ヘッダで送る。
 *
 * ログインしていない場合は、`Error` を投げる。
 *
 * API がエラーを返した場合は、`ApiError` を投げる。
 *
 * 成功した場合は、レスポンスの JSON を返す (本文がない `204` の場合は undefined)。
 *
 * 引数:
 * - path: string (例: `/auth/me`)
 * - options?: RequestInit (body を除く) と、次の項目
 *   - json?: unknown (リクエストボディ)
 *   - auth?: boolean (省略時: true)
 *
 * @example
 * const me = await apiFetch<{ userId: string }>('/auth/me')
 * await apiFetch('/events', { method: 'POST', json: { name: 'イベント名' } })
 */
export async function apiFetch<T = void>(
  path: string,
  { json, auth = true, headers, ...init }: RequestOptions = {},
): Promise<T> {
  const requestHeaders = new Headers(headers)

  if (auth) {
    const firebaseAuth = getFirebaseAuth()
    // 保存されたログイン状態の復元が終わるまで待つ (起動直後は、ログイン済みでも currentUser が空のため)
    await firebaseAuth.authStateReady()
    const user = firebaseAuth.currentUser
    if (!user) {
      throw new Error('ログインしていません')
    }
    // 期限が切れていれば、SDK が更新して、最新のトークンを返す
    requestHeaders.set('Authorization', `Bearer ${await user.getIdToken()}`)
  }

  let body: string | undefined
  if (json !== undefined) {
    requestHeaders.set('Content-Type', 'application/json')
    body = JSON.stringify(json)
  }

  const response = await fetch(buildUrl(path), { ...init, headers: requestHeaders, body })

  if (!response.ok) {
    const problem = await response.json().catch(() => undefined)
    throw new ApiError(response.status, problem as ProblemDetail | undefined)
  }
  if (response.status === 204) {
    return undefined as T
  }
  return (await response.json()) as T
}
