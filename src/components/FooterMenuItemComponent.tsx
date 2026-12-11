import IconComponent, { type IconSize } from './IconComponent'
import { ICON_COLORS } from './iconColors'
import styles from './FooterMenuItemComponent.module.css'

type Props = {
  /** svg ファイルの URL(image.~~で指定) */
  src: string
  /** アイコンの下に表示するガイドテキスト */
  label: string
  /** 選択中かどうか。true: 選択中 (メインカラー) / false: 未選択 (グレー)。省略時は false */
  selected?: boolean
  /** アイコンのサイズ。`mini` (20px) / `small` (24px) / `medium` (29px) / `large` (39px)。省略時は `large` */
  iconSize?: IconSize
}

/** 選択状態別の色定義 (アイコンとテキスト共通) */
const VARIANT_COLORS = {
  unselected: 'gray',
  selected: 'main',
} as const

/**
 * フッターメニュー項目
 *
 * 未選択 / 選択中の 2種類を`selected` で切り替え
 *
 * FooterMenuComponentの`children`として使用
 *
 * 引数:
 * - src: string
 * - label: string
 * - selected?: boolean
 * - iconSize?: 'mini' | 'small' | 'medium' | 'large'
 *
 * @example
 * <FooterMenuItemComponent src={image.アイコン名} label="アイコン下テキスト" />
 * <FooterMenuItemComponent src={image.アイコン名} label="アイコン下テキスト" selected />
 */
export default function FooterMenuItemComponent({
  src,
  label,
  selected = false,
  iconSize,
}: Props) {
  const color = VARIANT_COLORS[selected ? 'selected' : 'unselected']

  return (
    <div className={styles.item} style={{ color: ICON_COLORS[color] }}>
      <IconComponent src={src} color={color} size={iconSize} />
      <span className={styles.label}>{label}</span>
    </div>
  )
}
