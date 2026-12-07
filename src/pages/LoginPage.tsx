import { useState } from 'react'
import { FirebaseError } from 'firebase/app'
import { image } from '../assets/icons'
import { signInWithGoogle } from '../auth/googleAuth'
import styles from './LoginPage.module.css'

// ユーザー自身がポップアップを閉じたときのエラーコード (エラーとして表示しない)
const CANCELED_CODES = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request']

// ログインに失敗したときに表示するメッセージ
function toErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError && error.code === 'auth/popup-blocked') {
    return 'ポップアップがブロックされました。ブラウザの設定で、このサイトのポップアップを許可してください。'
  }
  return 'ログインに失敗しました。時間をおいて、もう一度お試しください。'
}

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  // ログインしたユーザーの表示名 (ログイン後の画面遷移は未実装のため、ログインできたことの確認用)
  const [loggedInAs, setLoggedInAs] = useState('')

  const handleLogin = async () => {
    setIsLoading(true)
    setErrorMessage('')
    try {
      const user = await signInWithGoogle()
      setLoggedInAs(user.displayName ?? user.email ?? '')
    } catch (error) {
      if (error instanceof FirebaseError && CANCELED_CODES.includes(error.code)) return
      console.error(error)
      setErrorMessage(toErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    // 全要素を左右中央に揃える
    <div className={styles.page}>
      {/* ロゴ (画像ファイルは未追加のため、src は未指定) */}
      <img className={styles.logo} alt="" />
      {/* 公式ボタンの画像 (元は 180×40)。横幅 319px に合わせて、縦横比を保って拡大する。ポップアップを開いている間は、押せないようにする */}
      <button
        type="button"
        className={styles.button}
        onClick={handleLogin}
        disabled={isLoading}
      >
        <img src={image.google} alt="Google でログイン" />
      </button>
      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}
      {loggedInAs && <p role="status">ログインしました: {loggedInAs}</p>}
    </div>
  )
}
