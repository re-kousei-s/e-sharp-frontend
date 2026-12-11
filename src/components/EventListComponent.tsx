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
  /** カード全体をクリックしたときの処理 (画面遷移など)。状態ボタンを押したときは呼ばれない */
  onClick?: MouseEventHandler<HTMLDivElement>
  /** 状態ボタンをクリックしたときの処理 (ダイアログ展開を予定)。カード全体の押下は `onClick` */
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
 * - onClick?: MouseEventHandler<HTMLDivElement> (カード全体の押下。状態ボタンの押下とは別)
 * - onButtonClick?: MouseEventHandler<HTMLButtonElement> (状態ボタンの押下。カード全体の押下とは別)
 *
 * @example
 * <EventListComponent
 *   inProgress  // 開催中以外は後ろに ={false}
 *   title="イベント名"
 *   buttonLabel="表示テキスト"
 *   onClick={カード全体のクリックイベント}
 *   onButtonClick={状態ボタンのクリックイベント}
 * />
 */
export default function EventListComponent({
  inProgress,
  title,
  buttonLabel,
  onClick,
  onButtonClick,
}: Props) {
  const variant = inProgress ? styles.inProgress : styles.notInProgress

  // 状態ボタンの押下は、カード全体の押下 (遷移) に伝えない
  const handleButtonClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation()
    onButtonClick?.(e)
  }

  return (
    <BaseCardComponent color={inProgress ? 'sub' : 'white'} onClick={onClick}>
      <div className={`${styles.content} ${variant}`}>
        <IconComponent src={image.event} size='medium' color={inProgress ? 'text' : 'sub'} />
        {/* アイコンとタイトルの区切り線 */}
        <span className={styles.divider} aria-hidden="true" />
        <TitleComponent title={title} color={inProgress ? 'white' : 'title'} />
        <EventStateButtonComponent
          label={buttonLabel}
          inProgress={inProgress}
          onClick={handleButtonClick}
        />
      </div>
    </BaseCardComponent>
  )
}
