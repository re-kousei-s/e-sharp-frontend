import styles from './TitleComponent.module.css'

type Props = {
  /** 見出しとして表示するテキスト */
  title: string
  /** 文字色。`title` (タイトルカラー) / `white` (#FFF)。省略時は `title` */
  color?: 'title' | 'white'
}

/**
 * 見出しテキスト
 *
 * 文字色(`color`)はタイトルカラー(黒) / 白の 2種 (デフォルト: タイトルカラー)
 *
 * 引数:
 * - title: string
 * - color?: 'title' | 'white'
 *
 * @example
 * <TitleComponent title="ホーム" />
 * <TitleComponent title="ホーム" color="white" />
 */
export default function TitleComponent({ title, color = 'title' }: Props) {
  return <p className={`${styles.heading} ${styles[color]}`}>{title}</p>
}
