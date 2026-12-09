import type { ButtonHTMLAttributes } from 'react'
import styles from './ButtonBaseComponent.module.css'

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  /** 色の種類。`default` (サブカラー) / `cancel` (キャンセル) / `delete` (削除)。省略時は `default` */
  type?: 'default' | 'cancel' | 'delete'
  /** ダイアログ内で使うかどうか。true の場合は太字にしない。省略時は false */
  isDialog?: boolean
  /** 文字サイズ (px)。`16` / `20`。省略時は `16` */
  fontSize?: 16 | 20
  /** 横幅。`fit` (中身に合わせる) / `full` (親の描画可能領域いっぱい) / 任意の数値 (px)。省略時は `fit` */
  width?: 'fit' | 'full' | number
  /** 高さ (px)。省略時は 49.21px */
  height?: number
}

/**
 * 汎用的なボタンの土台
 *
 * `onClick` など通常の button 属性もそのまま指定できる。
 *
 * 引数:
 * - children?: ReactNode
 * - type?: 'default' | 'cancel' | 'delete'
 * - isDialog?: boolean
 * - fontSize?: 16 | 20
 * - width?: 'fit' | 'full' | number
 * - height?: number
 * - その他の button 属性: ButtonHTMLAttributes<HTMLButtonElement> (type を除く)
 *
 * @example
 * <ButtonBaseComponent onClick={クリックイベント}>ボタンの文字</ButtonBaseComponent>
 * <ButtonBaseComponent fontSize={20}>
 *   <IconComponent src={image.アイコン名} color="text" size="small" />
 *   ボタンの文字
 * </ButtonBaseComponent>
 * <ButtonBaseComponent width="full">横幅いっぱいのボタン</ButtonBaseComponent>
 * <ButtonBaseComponent width={横幅px} height={高さpx}>サイズ指定のボタン</ButtonBaseComponent>
 * <ButtonBaseComponent type="cancel" isDialog>キャンセル</ButtonBaseComponent>
 */
export default function ButtonBaseComponent({
  type = 'default',
  isDialog = false,
  fontSize = 16,
  width = 'fit',
  height,
  style,
  className,
  children,
  ...rest
}: Props) {
  // 数値の横幅はクラスではなく style で指定する
  const isNumberWidth = typeof width === 'number'
  const buttonClassName = [
    styles.button,
    styles[`font${fontSize}`],
    !isNumberWidth && styles[width],
    type !== 'default' && styles[type],
    isDialog && styles.dialog,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const buttonStyle = {
    ...(isNumberWidth && { width }),
    ...(height !== undefined && { height }),
    ...style,
  }

  return (
    <button {...rest} type="button" className={buttonClassName} style={buttonStyle}>
      {children}
    </button>
  )
}
