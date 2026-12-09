import { useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react'
import styles from './PasscodeInputComponent.module.css'

// 桁数
const LENGTH = 4

type Props = {
  /** 入力が変わったときの処理。入力済みの数字をつなげた文字列 (0〜4 文字) を受け取る */
  onChange: (passcode: string) => void
}

/**
 * 4 桁の数字の入力欄 (1 桁ずつの四角)
 *
 * 入力すると次の欄へ移動し、空の欄で削除キーを押すと前の欄へ戻る。
 *
 * 引数:
 * - onChange: (passcode: string) => void
 *
 * @example
 * <PasscodeInputComponent onChange={入力値を受け取る処理} />
 */
export default function PasscodeInputComponent({ onChange }: Props) {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(''))
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target
    const digit = value.replace(/\D/g, '').slice(-1)
    // 数字以外が入力された場合は、何も変えない
    if (value !== '' && digit === '') return

    const next = digits.map((current, i) => (i === index ? digit : current))
    setDigits(next)
    onChange(next.join(''))
    if (digit) inputs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && digits[index] === '') {
      event.preventDefault()
      inputs.current[index - 1]?.focus()
    }
  }

  return (
    <div className={styles.passcode}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => { inputs.current[index] = element }}
          className={styles.digit}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          aria-label={`パスワード ${index + 1}桁目`}
          value={digit}
          onChange={(event) => { handleChange(index, event) }}
          onKeyDown={(event) => { handleKeyDown(index, event) }}
          // 入力済みの欄は、次の入力で上書きできるように選択状態にする
          onFocus={(event) => { event.target.select() }}
        />
      ))}
    </div>
  )
}
