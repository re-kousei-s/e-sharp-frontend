/// <reference types="vite/client" />

// import.meta.env で使う環境変数 (config/*.env の VITE_ で始まる変数)
interface ImportMetaEnv {
  /** API の接続先 (例: http://localhost:8080/v1) */
  readonly VITE_API_BASE_URL: string
  /** Firebase の API キー */
  readonly VITE_FIREBASE_API_KEY: string
  /** Firebase の認証ドメイン */
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  /** Firebase のプロジェクト ID */
  readonly VITE_FIREBASE_PROJECT_ID: string
  /** Firebase のアプリ ID */
  readonly VITE_FIREBASE_APP_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
