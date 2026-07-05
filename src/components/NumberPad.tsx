import { DIGITS } from '../lib/sudoku'

interface NumberPadProps {
  onInput: (value: number) => void
  disabled: boolean
}

export function NumberPad({ onInput, disabled }: NumberPadProps) {
  return (
    <div className="numpad">
      {DIGITS.map((digit) => (
        <button
          key={digit}
          type="button"
          className="numpad__btn"
          onClick={() => onInput(digit)}
          disabled={disabled}
          aria-label={`${digit} setzen`}
        >
          {digit}
        </button>
      ))}
    </div>
  )
}
