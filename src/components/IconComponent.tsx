import type { CSSProperties, MouseEventHandler } from 'react'
import { ICON_COLORS, type IconColor } from './iconColors'
import styles from './IconComponent.module.css'

export type IconSize = 'mini' | 'small' | 'medium' | 'large'

const ICON_SIZES: Record<IconSize, number> = {
  mini: 20,
  small: 24,
  medium: 29,
  large: 39,
}

type Props = {
  /** svg ファイルの URL(image.~~で指定) */
  src: string
  /** アイコンの色
   * sub (サブカラー: デフォルト) / main (メインカラー) / text(文字色) / title(タイトル色)  // 共通定義カラー
   * low(#6FAF8A) / moderate(#D9AC55) / high(#C97575)             // 混雑状況カラー
   * gray (#A5A5A5) / cancel(#B36464) / white(#FFF) // その他
   */
  color?: IconColor
  /** サイズ
   * mini(20px) / small(24px) / medium(29px) / large(39px: デフォルト)、または任意の数値 (px)
   */
  size?: IconSize | number
} & (
  | { // クリック処理がない場合は aria-label 不要
      onClick?: undefined
      'aria-label'?: undefined
    }
  | {
      onClick: MouseEventHandler<HTMLButtonElement>
      /** スクリーンリーダー向けのラベル (onClick を指定する場合は必須) */
      'aria-label': string
    }
)

/**
 * svg アイコン
 *
 * `onClick` を指定する場合は、`aria-label` (概要テキスト)も必須。
 *
 * 引数:
 * - src: string
 * - color?: 
 *   - 共通定義カラー: `sub` (デフォルト) / `main` / `text` / `title`
 *   - 混雑状況カラー: `low` / `moderate` / `high`
 *   - その他: `gray`(#A5A5A5) / `cancel`(#B36464) / `white`(#FFF)
 * - size?: `mini` | `small` | `medium` | `large` | 任意の数字
 * - onClick?: MouseEventHandler<HTMLButtonElement>
 * - aria-label?: string (onClick を指定する場合は必須)
 *
 * @example
 * <IconComponent src={image.アイコン名} color="gray" size="small" />
 * <IconComponent src={image.アイコン名} size={任意の数値} />
 * <IconComponent src={image.アイコン名} onClick={クリックイベント} aria-label="概要" />
 */
export default function IconComponent({
  src,
  color = 'sub',
  size = 'large',
  onClick,
  'aria-label': ariaLabel,
}: Props) {
  const style = {
    '--icon-src': `url("${src}")`,
    '--icon-color': ICON_COLORS[color],
    '--icon-size': `${typeof size === 'number' ? size : ICON_SIZES[size]}px`,
  } as CSSProperties

  if (onClick) {
    return (
      <button type="button" className={styles.button} onClick={onClick} aria-label={ariaLabel}>
        <span className={styles.icon} style={style} aria-hidden="true" />
      </button>
    )
  }

  return <span className={styles.icon} style={style} aria-hidden="true" />
}
