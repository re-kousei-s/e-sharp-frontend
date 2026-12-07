import { createContext } from 'react'
import type { User } from 'firebase/auth'

/** ログイン状態 */
export type AuthState = {
  /** ログインしているユーザー。未ログインの場合は null */
  user: User | null
  /** ログイン状態を確認している間は true (再読み込み直後は、ログイン済みでも、確認が終わるまで user が null のため) */
  isLoading: boolean
}

/** ログイン状態を、アプリ全体に渡すための入れ物 (AuthProvider が値を入れ、useAuth が取り出す) */
export const AuthContext = createContext<AuthState | null>(null)
