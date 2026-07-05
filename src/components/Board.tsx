import { Cell } from './Cell'
import { boxOf, CELLS, colOf, findConflicts, rowOf } from '../lib/sudoku'
import type { Board as BoardType } from '../types'

interface BoardProps {
  board: BoardType
  puzzle: BoardType
  selected: number | null
  onSelect: (index: number) => void
}

export function Board({ board, puzzle, selected, onSelect }: BoardProps) {
  const conflicts = findConflicts(board)
  const selectedValue = selected !== null ? board[selected] : 0

  return (
    <div className="board" role="grid" aria-label="Sudoku-Feld">
      {Array.from({ length: CELLS }, (_, i) => {
        const isPeer =
          selected !== null &&
          selected !== i &&
          (rowOf(selected) === rowOf(i) ||
            colOf(selected) === colOf(i) ||
            boxOf(selected) === boxOf(i))
        const isSameValue =
          selectedValue !== 0 && board[i] === selectedValue && i !== selected

        return (
          <Cell
            key={i}
            index={i}
            value={board[i]}
            isGiven={puzzle[i] !== 0}
            isSelected={selected === i}
            isPeer={isPeer}
            isSameValue={isSameValue}
            isConflict={conflicts.has(i)}
            onSelect={onSelect}
          />
        )
      })}
    </div>
  )
}
