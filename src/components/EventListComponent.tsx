import type { MouseEventHandler } from 'react'
import BaseCardComponent from './BaseCardComponent'
import EventStateButtonComponent from './EventStateButtonComponent'
import TitleComponent from './TitleComponent'
import styles from './EventListComponent.module.css'
import IconComponent from './IconComponent'
import { image } from '../assets/icons'

type Props = {
  /** 開催中であるか */
  inProgress: boolean
  /** イベントのタイトル */
  title: string
  /** 状態ボタン内に表示するテキスト */
  buttonLabel: string
  /** 状態ボタンをクリックしたときの処理 (ダイアログ展開を予定) */
  onButtonClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * イベント一覧の 1 件分を表示するカード
 *
 * 開催中は`inProgress`, それ以外は`inProgress={false}`
 *
 * 引数:
 * - inProgress: boolean
 * - title: string
 * - buttonLabel: string
 * - onButtonClick?: MouseEventHandler<HTMLButtonElement>
 *
 * @example
 * <EventListComponent
 *   inProgress  // 開催中以外は後ろに ={false}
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
    <BaseCardComponent color={inProgress ? 'sub' : 'white'}>
      <div className={`${styles.content} ${variant}`}>
        <IconComponent src={image.event} size='medium' color={inProgress ? 'text' : 'sub'} />
        {/* アイコンとタイトルの区切り線 */}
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
