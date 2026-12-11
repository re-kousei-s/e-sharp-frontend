import { useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { getFirebaseAuth } from '../lib/firebase'
import { AuthContext, type AuthState } from './AuthContext'

type Props = {
  /** ログイン状態を使うコンポーネント (アプリ全体を包む) */
  children: ReactNode
}

/**
 * ログイン状態を、アプリ全体に渡す。
 *
 * Firebase のログイン状態を監視し、ログイン・ログアウトのたびに、値を更新する。
 *
 * 再読み込みしても、保存されたログイン状態を復元する (復元の確認が終わるまでは `isLoading` が true)。
 *
 * Firebase の設定値が未設定の場合は、エラーを出力し、未ログインとして扱う (アプリは、起動できる)。
 *
 * 子のコンポーネントでは、`useAuth()` で値を取り出す。
 *
 * 引数:
 * - children: ReactNode
 *
 * @example
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 */
export default function AuthProvider({ children }: Props) {
  const [state, setState] = useState<AuthState>({ user: null, isLoading: true })

  useEffect(() => {
    let auth
    try {
      auth = getFirebaseAuth()
    } catch (error) {
      console.error(error)
      setState({ user: null, isLoading: false })
      return
    }
    // ログイン状態が変わるたびに呼ばれる (戻り値は、監視を止める関数)
    return onAuthStateChanged(auth, (user) => setState({ user, isLoading: false }))
  }, [])

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}
