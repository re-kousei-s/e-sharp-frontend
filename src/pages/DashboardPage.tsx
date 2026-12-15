import { useState, type KeyboardEvent } from 'react'
import { useLocation, useParams } from 'react-router'
import { image } from '../assets/icons'
import ButtonBaseComponent from '../components/ButtonBaseComponent'
import DialogComponent from '../components/DialogComponent'
import type { CongestionState } from '../components/congestionStates'
import FloorInfoComponent from '../components/FloorInfoComponent'
import FooterComponent from '../components/FooterComponent'
import IconComponent from '../components/IconComponent'
import RoundButtonComponent from '../components/RoundButtonComponent'
import TitleComponent from '../components/TitleComponent'
import styles from './DashboardPage.module.css'

// 右上のボタンの定義。label はボタン直下の表示テキストと aria-label に共通で使う
const HEADER_BUTTONS = [
  {
    src: image.camera,
    label: 'カメラ一覧',
    // TODO: カメラ一覧実装時に修正
    onClick: () => { alert('カメラ一覧へ') /* navigate('/camera') */ },
  },
  {
    src: image.addPerson,
    label: '招待・権限',
    // TODO: ゲスト招待実装時に修正
    onClick: () => { alert('招待・権限付与画面へ') /* navigate('/guest') */ },
  },
]

// フロアの状況 (GET /events/{eventId}/dashboard の floors のうち、画面で使う項目)
// TODO: API では level と batteryLevel が null の場合があるため、連携時に表示を決める
type FloorStatus = {
  floorId: string
  name: string
  level: 'LOW' | 'MEDIUM' | 'HIGH'
  staffCount: number
  devices: { id: string; name: string; batteryLevel: number }[]
}

// API の混雑区分と、表示の混雑状況の対応
const CONGESTION_BY_LEVEL: Record<FloorStatus['level'], CongestionState> = {
  LOW: 'low',
  MEDIUM: 'moderate',
  HIGH: 'high',
}

// TODO: API 連携後は、GET /events/{eventId}/dashboard の返り値に置き換える (仮データ)
const FLOORS: FloorStatus[] = [
  {
    floorId: '1a6f3c20-7d45-4b8e-9a12-5c0d8e2f4a01',
    name: '1F',
    level: 'LOW',
    staffCount: 3,
    devices: [
      { id: 'F1-123A', name: '入口', batteryLevel: 82 },
      { id: 'F1-456B', name: '階段A', batteryLevel: 8 },
    ],
  },
  {
    floorId: '2b7a4d31-8e56-4c9f-ab23-6d1e9f3a5b02',
    name: '2F',
    level: 'HIGH',
    staffCount: 5,
    devices: [{ id: 'F2-789E', name: '階段B', batteryLevel: 45 }],
  },
]

export default function DashboardPage() {
  // ホームでカードを押したときに渡されたイベント名 (直接 URL を開いた場合などは渡されない)
  // TODO: API 連携後は、URL の eventId から GET /events/{eventId} で取得する
  const location = useLocation()
  const { eventId } = useParams()
  const [eventName, setEventName] = useState<string>(location.state?.eventName ?? 'ダッシュボード')
  const [isEditing, setIsEditing] = useState(false)
  const [floors, setFloors] = useState(FLOORS)
  // 混雑状況変更ダイアログの対象フロア (null の間はダイアログを閉じている)
  const [stateDialogFloorId, setStateDialogFloorId] = useState<string | null>(null)
  // スタッフ人数変更ダイアログの対象フロア (null の間はダイアログを閉じている)
  const [staffDialogFloorId, setStaffDialogFloorId] = useState<string | null>(null)
  const staffDialogFloor = floors.find((floor) => floor.floorId === staffDialogFloorId)

  // ダイアログでスタッフ人数の変更 API が成功したあと、画面の表示を確定した人数に変える
  // TODO: API 連携後は、ダッシュボードの再取得に置き換える
  const changeFloorStaff = (staffCount: number) => {
    setFloors((current) => current.map((floor) => (
      floor.floorId === staffDialogFloorId ? { ...floor, staffCount } : floor
    )))
    setStaffDialogFloorId(null)
  }

  // ダイアログで混雑状況の変更 API が成功したあと、画面の表示を選んだ状況に変える
  // TODO: API 連携後は、ダッシュボードの再取得に置き換える
  const changeFloorState = (state: CongestionState) => {
    const level = (Object.keys(CONGESTION_BY_LEVEL) as FloorStatus['level'][])
      .find((key) => CONGESTION_BY_LEVEL[key] === state)
    if (!level) return
    setFloors((current) => current.map((floor) => (
      floor.floorId === stateDialogFloorId ? { ...floor, level } : floor
    )))
    setStateDialogFloorId(null)
  }

  // Enter で確定、Escape で取り消し (欄外タップは onBlur で取り消し)
  const handleNameKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return // 日本語の変換中の Enter / Escape は無視する
    if (e.key === 'Enter') {
      const newName = e.currentTarget.value.trim()
      // TODO: API 連携後は、PATCH /events/{eventId} で保存する
      if (newName) setEventName(newName) // 空欄の場合は、元の名前のままにする
      setIsEditing(false)
    }
    if (e.key === 'Escape') setIsEditing(false)
  }

  return <>
    {/* ヘッダー: 左にイベント名と編集アイコン、右上にボタン群 (タイトルは画面の上端から 48px) */}
    <div className={styles.header}>
      <div className={styles.titleArea}>
        {isEditing ? (
          <input
            type="text"
            className={styles.titleInput}
            defaultValue={eventName}
            maxLength={100}
            autoFocus
            // 欄外タップなどでフォーカスが外れたら、入力内容を捨てて元の名前に戻す
            onBlur={() => setIsEditing(false)}
            enterKeyHint="done"
            onKeyDown={handleNameKeyDown}
            aria-label="イベント名"
          />
        ) : (
          <>
            <TitleComponent title={eventName} />
            <IconComponent
              src={image.edit}
              color="title"
              size="small"
              onClick={() => setIsEditing(true)}
              aria-label="イベント名を編集"
            />
          </>
        )}
      </div>
      <div className={styles.buttons}>
        {HEADER_BUTTONS.map((button) => (
          <div key={button.label} className={styles.buttonItem}>
            <RoundButtonComponent
              src={button.src}
              aria-label={button.label}
              iconSize="mini"
              onClick={button.onClick}
            />
            <span className={styles.label}>{button.label}</span>
          </div>
        ))}
      </div>
    </div>

    <div className={styles.content}>
      {/* フロアごとの状況 */}
      <div className={styles.floors}>
        {floors.map((floor) => (
          <FloorInfoComponent
            key={floor.floorId}
            floorName={floor.name}
            state={CONGESTION_BY_LEVEL[floor.level]}
            staffCount={floor.staffCount}
            devices={floor.devices.map((device) => ({
              id: device.id,
              name: device.name,
              battery: device.batteryLevel,
            }))}
            onChangeState={() => { setStateDialogFloorId(floor.floorId) }}
            onChangeStaff={() => { setStaffDialogFloorId(floor.floorId) }}
          />
        ))}
      </div>

      {/* フロアカードの下の区切り線 */}
      <hr className={styles.divider} />

      <ButtonBaseComponent
        width="full"
        // TODO: フロア追加の実装時に修正
        onClick={() => { alert('フロア追加') }}
      >
        + フロア追加
      </ButtonBaseComponent>
    </div>

    {/* フッターの上の固定領域 (上端の線は画面いっぱい) */}
    <div className={styles.fixedArea}>
      {/* 左: 訪問者への共有 */}
      <div className={styles.share}>
        <div className={styles.shareGuide}>
          <p className={styles.shareText}>訪問者に<br />共有してください</p>
          <button
            type="button"
            className={styles.downloadButton}
            // TODO: QR コードのダウンロード実装時に修正
            onClick={() => { alert('QR コードのダウンロード') }}
          >
            ダウンロード
          </button>
        </div>
        {/* TODO: QR コードの実装時に置き換え (仮のアイコン) */}
        <IconComponent src={image.addQr} color="title" size={65} />
      </div>

      {/* 右: 訪問者用画面の設定 */}
      <ButtonBaseComponent
        width={171}
        height={61}
        // TODO: 訪問者用画面設定の実装時に修正
        onClick={() => { alert('訪問者用画面設定へ') }}
      >
        訪問者用<br />画面設定ボタン
      </ButtonBaseComponent>
    </div>

    <FooterComponent />

    {/* 混雑状況変更ダイアログ */}
    {stateDialogFloorId && (
      <DialogComponent
        type="congestion"
        eventId={eventId}
        floorId={stateDialogFloorId}
        onClose={() => { setStateDialogFloorId(null) }}
        onSelectState={changeFloorState}
      />
    )}

    {/* スタッフ人数変更ダイアログ */}
    {staffDialogFloor && (
      <DialogComponent
        type="staff"
        floorId={staffDialogFloor.floorId}
        staffCount={staffDialogFloor.staffCount}
        onClose={() => { setStaffDialogFloorId(null) }}
        onStaffChange={changeFloorStaff}
      />
    )}
  </>
}
