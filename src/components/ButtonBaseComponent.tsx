import type { ButtonHTMLAttributes } from 'react'
import styles from './ButtonBaseComponent.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** 文字サイズ (px)。`16` / `20`。省略時は `16` */
  fontSize?: 16 | 20
}

/**
 * 汎用的なボタンの土台 (高さ 49.21px / 角の半径 10px / 内余白 上下 8px・左右 10px)。
 *
 * 背景色はサブカラー、文字色は背景色 (colors.background)、文字は太字。
 *
 * 幅は中身に合わせる。
 *
 * `children` は上下左右の中央に配置し、複数の場合は 8px 間隔の横並びにする。
 *
 * 中に IconComponent を置く場合は、背景と同じ色にならないように `color` を指定する (既定はサブカラー)。
 *
 * `onClick` など通常の button 属性もそのまま指定できる。
 *
 * `type` の既定値は `button`。
 *
 * 引数:
 * - children?: ReactNode
 * - fontSize?: 16 | 20
 * - その他の button 属性: ButtonHTMLAttributes<HTMLButtonElement>
 *
 * @example
 * <ButtonBaseComponent onClick={クリックイベント}>ボタンの文字</ButtonBaseComponent>
 * <ButtonBaseComponent fontSize={20}>
 *   <IconComponent src={image.アイコン名} color="text" size="small" />
 *   ボタンの文字
 * </ButtonBaseComponent>
 */
export default function ButtonBaseComponent({
  fontSize = 16,
  className,
  children,
  ...rest
}: Props) {
  const buttonClassName = [styles.button, styles[`font${fontSize}`], className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type="button" {...rest} className={buttonClassName}>
      {children}
    </button>
  )
}
