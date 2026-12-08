import { useLocation } from 'react-router'
import { image } from '../assets/icons'
import FooterMenuComponent from './FooterMenuComponent'
import FooterMenuItemComponent from './FooterMenuItemComponent'

// フッターの項目 (配列の順に左から表示する)。ここを変えると、全画面のフッターが変わる
// path は、表示中の画面がその項目かどうかの判定に使う
// TODO: レンタル・端末一覧の画面は未実装のため、path は仮
const ITEMS = [
  { src: image.rental, label: 'レンタル', path: '/rental' },
  { src: image.event, label: 'イベント', path: '/' },
  { src: image.mobile, label: '端末一覧', path: '/devices' },
]

/**
 * 全画面共通のフッター
 *
 * 項目はこのファイル内の `ITEMS` で定義する。表示中の URL に一致する項目が選択中になる (`/events/...` は「イベント」)。
 *
 * 項目を押したときの画面遷移は未実装。
 *
 * 画面の下端に固定表示されるため、呼び出し側で下余白を確保する。
 *
 * 引数: なし
 *
 * @example
 * <FooterComponent />
 */
export default function FooterComponent() {
  const { pathname } = useLocation()

  return (
    <FooterMenuComponent>
      {ITEMS.map((item) => (
        <FooterMenuItemComponent
          key={item.label}
          src={item.src}
          label={item.label}
          // イベントは、各イベントの画面 (/events/...) でも選択中にする
          selected={item.path === pathname || (item.path === '/' && pathname.startsWith('/events/'))}
        />
      ))}
    </FooterMenuComponent>
  )
}
