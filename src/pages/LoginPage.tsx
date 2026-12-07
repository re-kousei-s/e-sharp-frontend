import { useState } from 'react'
import { FirebaseError } from 'firebase/app'
import { useNavigate } from 'react-router'
import { image } from '../assets/icons'
import { signInWithGoogle } from '../auth/googleAuth'
import styles from './LoginPage.module.css'

// ログイン成功後の遷移先 (未定のため、仮でホームにしている)
const AFTER_LOGIN_PATH = '/'

// ユーザー自身がポップアップを閉じたときのエラーコード
const CANCELED_CODES = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request']

// ログイン失敗時の表示メッセージ
function toErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError && error.code === 'auth/popup-blocked') {
    return 'ポップアップがブロックされました。ブラウザの設定で、このサイトのポップアップを許可してください。'
  }
  return 'ログインに失敗しました。時間をおいて、もう一度お試しください。'
}

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  // 「Google でログイン」ボタンを押したときの処理
  const handleLogin = async () => {
    setIsLoading(true)  // ログイン処理を開始する
    setErrorMessage('') // 前回のエラー表示を消す
    try {
      await signInWithGoogle()                             // Google のポップアップでログインする
      navigate(AFTER_LOGIN_PATH, { replace: true })        // 成功: 遷移する (戻るボタンでログイン画面に戻らないように、履歴を置き換える)
    } catch (error) {
      // 自分でポップアップを閉じた場合は、何も表示しない
      if (error instanceof FirebaseError && CANCELED_CODES.includes(error.code)) return
      console.error(error)                    // 詳しい内容は、コンソールに出す
      setErrorMessage(toErrorMessage(error))  // 失敗: エラーメッセージを表示する
    } finally {
      setIsLoading(false) // 成功・失敗に関わらずログイン処理を終了する
    }
  }

  return (
    <div className={styles.page}>
      {/* ロゴ */}
      <img className={styles.logo} alt="" />
      {/* ログインボタン */}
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
    </div>
  )
}
