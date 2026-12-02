import type { ButtonHTMLAttributes } from 'react'
import styles from './ButtonBaseComponent.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** 文字サイズ (px)。`16` / `20`。省略時は `16` */
  fontSize?: 16 | 20
}

/**
 * 汎用的なボタンの土台
 *
 * `onClick` など通常の button 属性もそのまま指定できる。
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
