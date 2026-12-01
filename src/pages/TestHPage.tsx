import { useState } from 'react'
import { image } from '../assets/icons'
import ButtonBaseComponent from '../components/ButtonBaseComponent'
import CounterComponent from '../components/CounterComponent'
import EventListComponent from '../components/EventListComponent'
import EventStateComponent from '../components/EventStateComponent'
import FooterMenuComponent from '../components/FooterMenuComponent'
import FooterMenuItemComponent from '../components/FooterMenuItemComponent'
import GuideTextComponent from '../components/GuideTextComponent'
import IconComponent from '../components/IconComponent'
import NameInputComponent from '../components/NameInputComponent'
import RoundButtonComponent from '../components/RoundButtonComponent'
import TitleComponent from '../components/TitleComponent'

const footerMenus = [
  { src: image.rental, label: 'レンタル' },
  { src: image.event, label: 'イベント' },
  { src: image.mobile, label: '端末一覧' },
]

export default function TestHPage() {
  // 選択中のフッターメニュー (ラベルで識別)。メニューの切り替え処理は未実装
  const selectedMenu = 'イベント'
  // NameInputComponent の試し置き用の入力値
  const [eventName, setEventName] = useState('')
  const [floorName, setFloorName] = useState('')
  // CounterComponent の試し置き用の値
  const [count, setCount] = useState(0)

  return (
    <>
      <div
        id="headerIcons"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <IconComponent src={image.settings} size="large" />
        <RoundButtonComponent src={image.add} aria-label="追加" />
      </div>
      <TitleComponent title="イベント一覧" />
      <GuideTextComponent text="開催中のイベントの確認や、イベント追加ができます" />
      {/* 下余白は固定表示のフッター (77px) に隠れないための確保分 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginTop: '12px',
          paddingBottom: '89px',
        }}
      >
        <NameInputComponent
          target="event"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
        />
        {/* 試し置きのため、キャンセルは入力値を消すだけ */}
        <NameInputComponent
          target="floor"
          value={floorName}
          onChange={(e) => setFloorName(e.target.value)}
          onCancel={() => setFloorName('')}
        />
        <CounterComponent value={count} onChange={setCount} />
        {/* ButtonBaseComponent の試し置き (押下処理はなし) */}
        <ButtonBaseComponent>文字サイズ16</ButtonBaseComponent>
        <ButtonBaseComponent fontSize={20}>
          <IconComponent src={image.add} color="text" size="small" />
          文字サイズ20
        </ButtonBaseComponent>
        {/* EventStateComponent の試し置き (押下処理は未実装) */}
        <EventStateComponent state="low" />
        <EventStateComponent state="moderate" />
        <EventStateComponent state="high" />
        <EventListComponent inProgress title="開催中のイベント" buttonLabel="開催中" />
        <EventListComponent inProgress={false} title="イベント名〇〇〇〇〇〇〇〇〇〇" buttonLabel="終了" />
      </div>
      <FooterMenuComponent>
        {footerMenus.map((menu) => (
          <FooterMenuItemComponent
            key={menu.label}
            src={menu.src}
            label={menu.label}
            selected={menu.label === selectedMenu}
          />
        ))}
      </FooterMenuComponent>
    </>
  )
}