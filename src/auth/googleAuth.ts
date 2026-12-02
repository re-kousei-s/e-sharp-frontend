import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { getFirebaseAuth } from '../lib/firebase'

/**
 * Google アカウントでログインする (ポップアップ方式)。
 *
 * Google のアカウント選択画面をポップアップで開き、選んだアカウントでログインする。
 *
 * ボタンを押したときの処理の中で呼ぶこと (それ以外だと、ブラウザにポップアップをブロックされる)。
 *
 * ログイン後のトークンの保持と更新は、Firebase の SDK が行う。
 *
 * ポップアップを閉じた場合やログインに失敗した場合は、エラーを投げる (呼び出し側で処理する)。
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
 * ログアウトする。
 *
 * Firebase の SDK が保持しているログイン状態を破棄する。
 *
 * @example
 * await signOut()
 */
export async function signOut(): Promise<void> {
  await firebaseSignOut(getFirebaseAuth())
}
