import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'

// Firebase の設定値 (config/*.env の VITE_FIREBASE_* から読む)
const firebaseConfig = {
  VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
}

/**
 * Firebase の認証 (Auth) を返す。
 *
 * 初期化は、初めて呼ばれたときに行う (2 回目以降は同じものを返す)。
 *
 * 設定値が空のままでも、この関数を呼ぶまでは、アプリは起動できる。
 *
 * 設定値が空の場合は、不足している変数の名前を含むエラーを投げる。
 *
 * @example
 * const auth = getFirebaseAuth()
 */
export function getFirebaseAuth(): Auth {
  const missing = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([name]) => name)
  if (missing.length > 0) {
    throw new Error(`Firebase の設定値が未設定です: ${missing.join(', ')}`)
  }

  const app =
    getApps().length > 0
      ? getApp()
      : initializeApp({
          apiKey: firebaseConfig.VITE_FIREBASE_API_KEY,
          authDomain: firebaseConfig.VITE_FIREBASE_AUTH_DOMAIN,
          projectId: firebaseConfig.VITE_FIREBASE_PROJECT_ID,
          appId: firebaseConfig.VITE_FIREBASE_APP_ID,
        })
  return getAuth(app)
}
