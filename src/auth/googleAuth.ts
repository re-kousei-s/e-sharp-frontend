import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { getFirebaseAuth } from '../lib/firebase'

/**
 * Googleログイン関数
 * 
 * ボタン押下イベントで呼ぶこと (それ以外だと、ブラウザにポップアップをブロックされる)。
 *
 * @returns ログインしたユーザー
 *
 * @example
 * const user = await signInWithGoogle()
 */
export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider()
  // ログイン済みの Google アカウントがあっても、毎回アカウント選択画面を表示する
  provider.setCustomParameters({ prompt: 'select_account' })
  const result = await signInWithPopup(getFirebaseAuth(), provider)
  return result.user
}

/**
 * Googleログアウト関数
 *
 * @example
 * await signOut()
 */
export async function signOut(): Promise<void> {
  await firebaseSignOut(getFirebaseAuth())
}
