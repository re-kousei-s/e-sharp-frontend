import { useContext } from 'react'
import { AuthContext, type AuthState } from './AuthContext'

/**
 * ログイン状態を取得する。
 *
 * `AuthProvider` の内側で使うこと (外側で使うと、エラーを投げる)。
 *
 * 返す値:
 * - user: ログインしているユーザー (未ログインは null)
 * - isLoading: ログイン状態を確認している間は true
 *
 * `isLoading` が true の間は、`user` が null でも、未ログインとは限らない。
 * ログイン状態で表示を分ける場合は、`isLoading` が false になってから判断すること。
 *
 * @example
 * const { user, isLoading } = useAuth()
 * if (isLoading) return null
 * return user ? <p>{user.displayName}</p> : <p>未ログイン</p>
 */
export function useAuth(): AuthState {
  const state = useContext(AuthContext)
  if (!state) {
    throw new Error('useAuth は、AuthProvider の内側で使ってください')
  }
  return state
}
