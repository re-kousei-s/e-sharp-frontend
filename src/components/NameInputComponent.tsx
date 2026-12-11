import type { ChangeEventHandler, MouseEventHandler } from 'react'
import { image } from '../assets/icons'
import BaseCardComponent from './BaseCardComponent'
import IconComponent from './IconComponent'
import styles from './NameInputComponent.module.css'

// このコンポーネントでのみ使うアイコンサイズ (px)
const PHOTO_ICON_SIZE = 18
const CANCEL_ICON_SIZE = 20

const PLACEHOLDERS = {
  event: 'イベント名',
  floor: 'フロア名',
} as const

type Props = {
  /** 入力値 */
  value: string
  /** 入力値が変わったときの処理 */
  onChange: ChangeEventHandler<HTMLInputElement>
} & (
  | {
      /** 入力する対象(`target`)が イベントの場合 */
      target: 'event'
      onCancel?: undefined
    }
  | { 
      /** 入力する対象(`target`)が フロアの場合 */
      target: 'floor'
      /** キャンセルアイコンを押したときの処理 (target が floor の場合は必須) */
      onCancel: MouseEventHandler<HTMLButtonElement>
    }
)

/**
 * イベント名・フロア名の入力(作成)カード
 *
 * 入力する対象は、`target` で切り替え(`event` | `floor`)
 *
 * 入力値は、呼び出し側が `value` と `onChange` で管理
 *
 * `floor` の場合は `onCancel`(キャンセルボタンの処理) 必須
 *
 * 引数:
 * - target: 'event' | 'floor'
 * - value: string
 * - onChange: ChangeEventHandler<HTMLInputElement>
 * - onCancel?: MouseEventHandler<HTMLButtonElement> (target が floor の場合は必須)
 *
 * @example
 * <NameInputComponent target="event" value={入力値} onChange={入力時の処理} />
 * <NameInputComponent target="floor" value={入力値} onChange={入力時の処理} onCancel={キャンセル処理} />
 */
export default function NameInputComponent({ target, value, onChange, onCancel }: Props) {
  return (
    <BaseCardComponent>
      <div className={styles.content}>
        {target === 'event' && (
          <div className={styles.photo}>
            <svg className={styles.photoBorder} aria-hidden="true">
              <rect x="0.5" y="0.5" width="38" height="38" rx="2.5" />
            </svg>
            <IconComponent src={image.addPhoto} color="main" size={PHOTO_ICON_SIZE} />
            <span className={styles.photoLabel}>アイコン</span>
          </div>
        )}
        <input
          type="text"
          className={`${styles.input} ${styles[target]}`}
          value={value}
          onChange={onChange}
          placeholder={PLACEHOLDERS[target]}
          aria-label={PLACEHOLDERS[target]}
        />
        {target === 'floor' && (
          <IconComponent
            src={image.cancel}
            color="cancel"
            size={CANCEL_ICON_SIZE}
            onClick={onCancel}
            aria-label="キャンセル"
          />
        )}
      </div>
    </BaseCardComponent>
  )
}
