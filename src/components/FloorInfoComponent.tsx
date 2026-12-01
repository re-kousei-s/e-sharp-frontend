import { useState, type CSSProperties, type MouseEventHandler } from 'react'
import { image } from '../assets/icons'
import { CONGESTION_STATES, type CongestionState } from './congestionStates'
import IconComponent from './IconComponent'
import TitleComponent from './TitleComponent'
import styles from './FloorInfoComponent.module.css'

// この値 (%) 以下の充電状況は、警告の色で表示する
const LOW_BATTERY_THRESHOLD = 10

/** 紐付け中の端末 1 件分の情報 */
export type FloorDevice = {
  /** 端末を識別する ID */
  id: string
  /** 端末名 */
  name: string
  /** 充電の残量 (0〜100) */
  battery: number
}

type Props = {
  /** フロア名 */
  floorName: string
  /** 混雑状況。`'low'` (空いてる) / `'moderate'` (少し混雑) / `'high'` (混雑) */
  state: CongestionState
  /** スタッフ人数 */
  staffCount: number
  /** 紐付け中の端末一覧 */
  devices: FloorDevice[]
  /** 混雑状況の「変更」を押したときの処理 */
  onChangeState: MouseEventHandler<HTMLButtonElement>
  /** スタッフ人数の「変更」を押したときの処理 */
  onChangeStaff: MouseEventHandler<HTMLButtonElement>
}

/**
 * フロア名とその状態を表示するアコーディオンメニュー (幅 359px / 角の半径 10px / 内余白 20px)。
 *
 * 枠線と背景の色は、混雑状況 `state` で切り替わる (定義は congestionStates.ts)。
 *
 * ドロップシャドウを付ける。
 *
 * 閉じている場合は高さ 84px で、フロア名と開くアイコンを表示する。
 *
 * 開いた場合は高さを中身に合わせ、混雑状況・スタッフ人数と、紐付け中の端末一覧を表示する。
 *
 * 開閉は右端のアイコンで切り替え、初期状態は閉じている。
 *
 * フロア名と端末名は 1 行で表示し、収まらない場合は「…」で省略する。
 *
 * 充電の残量が 10% 以下の端末は、残量を赤で表示する。
 *
 * 「変更」を押したときの処理は、呼び出し側で指定する。
 *
 * 引数:
 * - floorName: string
 * - state: 'low' | 'moderate' | 'high'
 * - staffCount: number
 * - devices: FloorDevice[] ({ id: string; name: string; battery: number })
 * - onChangeState: MouseEventHandler<HTMLButtonElement>
 * - onChangeStaff: MouseEventHandler<HTMLButtonElement>
 *
 * @example
 * <FloorInfoComponent
 *   floorName="フロア名"
 *   state="low / moderate / high"
 *   staffCount={人数}
 *   devices={端末一覧}
 *   onChangeState={混雑状況の変更処理}
 *   onChangeStaff={スタッフ人数の変更処理}
 * />
 */
export default function FloorInfoComponent({
  floorName,
  state,
  staffCount,
  devices,
  onChangeState,
  onChangeStaff,
}: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const { label, icon, color, background } = CONGESTION_STATES[state]
  const style = { '--state-color': color, '--state-background': background } as CSSProperties

  return (
    <div className={isOpen ? styles.card : `${styles.card} ${styles.closed}`} style={style}>
      <div className={styles.header}>
        <TitleComponent title={floorName} />
        <IconComponent
          src={isOpen ? image.arrowUp : image.arrowDown}
          color="title"
          size={24}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? '閉じる' : '開く'}
        />
      </div>

      {isOpen && (
        <div className={styles.body}>
          {/* 混雑状況欄 */}
          <div className={styles.status}>
            <p className={styles.heading}>混雑状況</p>
            <div className={`${styles.row} ${styles.stateRow}`}>
              <IconComponent src={icon} color={state} size={16} />
              <span>{label}</span>
              <button
                type="button"
                className={styles.link}
                onClick={onChangeState}
                aria-label="混雑状況を変更"
              >
                変更
              </button>
            </div>
            <p className={styles.heading}>スタッフ人数</p>
            <div className={`${styles.row} ${styles.staffRow}`}>
              <span>{staffCount}人</span>
              <button
                type="button"
                className={styles.link}
                onClick={onChangeStaff}
                aria-label="スタッフ人数を変更"
              >
                変更
              </button>
            </div>
          </div>

          {/* 紐付け中端末欄 */}
          <div className={styles.devices}>
            <div className={styles.columns}>
              <span>紐付け中</span>
              <span>充電</span>
            </div>
            <ul className={styles.list}>
              {devices.length === 0 && <li className={styles.item}>紐付け中の端末はありません</li>}
              {devices.map((device) => (
                <li key={device.id} className={styles.item}>
                  <span className={styles.deviceName}>{device.name}</span>
                  <span
                    className={
                      device.battery <= LOW_BATTERY_THRESHOLD ? styles.lowBattery : styles.battery
                    }
                  >
                    {device.battery}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
