import type { MouseEventHandler } from 'react'
import BaseCardComponent from './BaseCardComponent'
import EventStateButtonComponent from './EventStateButtonComponent'
import TitleComponent from './TitleComponent'
import styles from './EventListComponent.module.css'
import IconComponent from './IconComponent'
import { colors } from '../styles/colors'
import { image } from '../assets/icons'

type Props = {
  /** 開催中かどうか。カードと内部要素の配色が切り替わる */
  inProgress: boolean
  /** イベントのタイトル */
  title: string
  /** 状態ボタン内に表示するテキスト */
  buttonLabel: string
  /** 状態ボタンをクリックしたときの処理 (ダイアログ展開を予定) */
  onButtonClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * イベント一覧の 1 件分を表示するカード。
 *
 * 背景は BaseCardComponent (高さ固定の `list` 指定)。
 *
 * 内部要素は横並びにし、上下中央に揃える。
 *
 * 左端からアイコン・縦線・タイトルを 8px 間隔で並べ、状態ボタンは右端に配置する。
 *
 * タイトルは 1 行で表示し、収まらない場合は「…」で省略する。
 *
 * アイコンとタイトルの間に、文字色と同じ色の縦線 (長さ 44px) を配置する。
 *
 * `inProgress` が true の場合は、背景色がサブカラー、タイトルと文字色が白 (#FFF)。
 *
 * `inProgress` が false の場合は、背景色が白、タイトルがタイトルカラー、文字色がサブカラー。
 *
 * 引数:
 * - inProgress: boolean
 * - title: string
 * - buttonLabel: string
 * - onButtonClick?: MouseEventHandler<HTMLButtonElement>
 *
 * @example
 * <EventListComponent
 *   inProgress
 *   title="イベント名"
 *   buttonLabel="表示テキスト"
 *   onButtonClick={クリックイベント}
 * />
 */
export default function EventListComponent({
  inProgress,
  title,
  buttonLabel,
  onButtonClick,
}: Props) {
  const variant = inProgress ? styles.inProgress : styles.notInProgress

  return (
    <BaseCardComponent color={inProgress ? 'sub' : 'white'} list>
      <div className={`${styles.content} ${variant}`}>
        <IconComponent src={image.event} size='medium' color={inProgress ? 'text' : 'sub'} />
        {/* アイコンとタイトルの区切り線 (装飾のため支援技術からは隠す) */}
        <span className={styles.divider} aria-hidden="true" />
        <TitleComponent title={title} color={inProgress ? 'white' : 'title'} />
        <EventStateButtonComponent
          label={buttonLabel}
          inProgress={inProgress}
          onClick={onButtonClick}
        />
      </div>
    </BaseCardComponent>
  )
}
