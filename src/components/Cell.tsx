interface CellProps {
  index: number
  value: number
  isGiven: boolean
  isSelected: boolean
  isPeer: boolean
  isSameValue: boolean
  isConflict: boolean
  onSelect: (index: number) => void
}

export function Cell({
  index,
  value,
  isGiven,
  isSelected,
  isPeer,
  isSameValue,
  isConflict,
  onSelect,
}: CellProps) {
  const classes = ['cell']
  if (isGiven) classes.push('cell--given')
  if (isSelected) classes.push('cell--selected')
  if (isPeer) classes.push('cell--peer')
  if (isSameValue) classes.push('cell--same')
  if (isConflict) classes.push('cell--conflict')

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={() => onSelect(index)}
      aria-label={`Feld ${index + 1}${value ? `, Wert ${value}` : ', leer'}`}
    >
      {value !== 0 ? value : ''}
    </button>
  )
}
