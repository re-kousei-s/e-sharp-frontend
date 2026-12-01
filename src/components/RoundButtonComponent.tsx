import type { ButtonHTMLAttributes } from 'react'
import { image } from '../assets/icons'
import IconComponent, { type IconSize } from './IconComponent'
import styles from './RoundButtonComponent.module.css'

// type 指定時のアイコンサイズ (px)
const SMALL_ICON_SIZE = 12

// type ごとのアイコン画像と色 (円の色と大きさは CSS で指定)
const VARIANTS = {
  inc: { src: image.add, color: 'white' },
  dec: { src: image.remove, color: 'title' },
} as const

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'> & {
  /** スクリーンリーダー向けのラベル (アイコンのみで文字がないため必須) */
  'aria-label': string
} & (
  | {
      type?: undefined
      /** 中央に表示するアイコンの svg (例: `image.add`) */
      src: string
      /** アイコンのサイズ。`'small'` (24px) / `'medium'` (29px) / `'large'` (39px)。省略時は `'small'` */
      iconSize?: IconSize
    }
  | {
      /** ボタンの種類。`'inc'` (黒い円に白の＋) / `'dec'` (白い円に黒の－)。省略時は通常の丸ボタン */
      type: 'inc' | 'dec'
      src?: undefined
      iconSize?: undefined
    }
)

/**
 * 中央にアイコンを内包する丸ボタン

 * `type` を指定しない場合
 *
 * - 縦横: 38px
 * - 背景色: サブカラー
 * - アイコン: `src` で指定
 * - サイズ: `iconSize`で指定(デフォルト: small)
 *
 * `type` に `inc` / `dec` を指定した場合
 * - `inc`: 加算ボタン
 * - `dec`: 減算ボタン
 * - `inc` / `dec` の場合、`src` と `iconSize` は指定不可
 *
 * 引数:
 * - type?: `inc` | `dec`
 * - src: string (type を指定しない場合は必須)
 * - iconSize?: 'small' | 'medium' | 'large' (type を指定しない場合のみ)
 * - aria-label(概要): string
 * - その他の button 属性: ButtonHTMLAttributes<HTMLButtonElement> (children, type を除く)
 *
 * @example
 * <RoundButtonComponent
 *   src={image.アイコン名}
 *   aria-label="追加"
 *   onClick={クリックイベント}
 * />
 * <RoundButtonComponent type="inc / dec" aria-label="概要" onClick={クリックイベント} />
 */
export default function RoundButtonComponent({
  type,
  src,
  iconSize = 'small',
  className,
  ...rest
}: Props) {
  const icon = type
    ? { ...VARIANTS[type], size: SMALL_ICON_SIZE }
    : { src, color: 'text' as const, size: iconSize }
  const buttonClassName = [styles.button, type && styles.small, type && styles[type], className]
    .filter(Boolean)
    .join(' ')

  return (
    <button {...rest} type="button" className={buttonClassName}>
      <IconComponent src={icon.src} color={icon.color} size={icon.size} />
    </button>
  )
}
