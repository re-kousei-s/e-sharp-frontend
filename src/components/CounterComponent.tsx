import { useState, type ChangeEvent } from 'react'
import RoundButtonComponent from './RoundButtonComponent'
import styles from './CounterComponent.module.css'

const MIN_VALUE = 0
const MAX_VALUE = 99

type Props = {
  /** カウンターの値 (0〜99) */
  value: number
  /** 値が変わったときの処理。新しい値を受け取る */
  onChange: (value: number) => void
}

/**
 * レンタル数カウンター
 * 
 * 入力欄を空にしたまま離れた場合は、0 になる。
 *
 * 値は、呼び出し側が `value` と `onChange` で管理する。
 *
 * 引数:
 * - value: number
 * - onChange: (value: number) => void
 *
 * @example
 * <CounterComponent value={値} onChange={値の更新処理} />
 */
export default function CounterComponent({ value, onChange }: Props) {
  // 入力欄を空にしている間だけ true (value は数値のため、空欄は別に管理する)
  const [isEmpty, setIsEmpty] = useState(false)

  const changeValue = (nextValue: number) => {
    setIsEmpty(false)
    onChange(nextValue)
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value
    if (text === '') {
      setIsEmpty(true)
      return
    }
    // 半角数字以外を含む入力と、上限を超える入力は反映しない
    if (!/^[0-9]+$/.test(text) || Number(text) > MAX_VALUE) return
    changeValue(Number(text))
  }

  const handleBlur = () => {
    if (isEmpty) changeValue(MIN_VALUE)
  }

  return (
    <div className={styles.counter}>
      <RoundButtonComponent
        type="dec"
        aria-label="減らす"
        disabled={value <= MIN_VALUE}
        onClick={() => changeValue(value - 1)}
      />
      <input
        type="text"
        inputMode="numeric"
        className={styles.input}
        value={isEmpty ? '' : String(value)}
        onChange={handleInputChange}
        onBlur={handleBlur}
        aria-label="数量"
      />
      <RoundButtonComponent
        type="inc"
        aria-label="増やす"
        disabled={value >= MAX_VALUE}
        onClick={() => changeValue(value + 1)}
      />
    </div>
  )
}
