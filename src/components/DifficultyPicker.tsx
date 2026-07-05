import type { Difficulty } from '../types'

interface DifficultyPickerProps {
  value: Difficulty
  onChange: (difficulty: Difficulty) => void
}

const OPTIONS: { key: Difficulty; label: string; emoji: string }[] = [
  { key: 'easy', label: 'Leicht', emoji: '🐣' },
  { key: 'medium', label: 'Mittel', emoji: '🦊' },
  { key: 'hard', label: 'Schwer', emoji: '🦁' },
]

export function DifficultyPicker({ value, onChange }: DifficultyPickerProps) {
  return (
    <div className="difficulty" role="group" aria-label="Schwierigkeit wählen">
      {OPTIONS.map((opt) => (
        <button
          key={opt.key}
          type="button"
          className={`difficulty__btn${value === opt.key ? ' difficulty__btn--active' : ''}`}
          onClick={() => onChange(opt.key)}
          aria-pressed={value === opt.key}
        >
          <span className="difficulty__emoji">{opt.emoji}</span>
          {opt.label}
        </button>
      ))}
    </div>
  )
}
