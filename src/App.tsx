import { useCallback, useEffect } from 'react'
import { Board } from './components/Board'
import { NumberPad } from './components/NumberPad'
import { Controls } from './components/Controls'
import { DifficultyPicker } from './components/DifficultyPicker'
import { WinOverlay } from './components/WinOverlay'
import { useGame } from './hooks/useGame'
import { colOf, rowOf, SIZE } from './lib/sudoku'
import type { Difficulty } from './types'
import './App.css'

export default function App() {
  const { state, dispatch } = useGame()
  const { board, puzzle, selected, difficulty, status, history } = state

  const selectedIsGiven = selected !== null && puzzle[selected] !== 0
  const canEdit = selected !== null && !selectedIsGiven && status === 'playing'

  // Keyboard support: digits 1-4, erase, and arrow-key navigation.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        dispatch({ type: 'INPUT', value: Number(e.key) })
        return
      }
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        dispatch({ type: 'ERASE' })
        return
      }
      if (e.key.startsWith('Arrow')) {
        e.preventDefault()
        const cur = selected ?? 0
        let r = rowOf(cur)
        let c = colOf(cur)
        if (e.key === 'ArrowUp') r = (r + SIZE - 1) % SIZE
        if (e.key === 'ArrowDown') r = (r + 1) % SIZE
        if (e.key === 'ArrowLeft') c = (c + SIZE - 1) % SIZE
        if (e.key === 'ArrowRight') c = (c + 1) % SIZE
        dispatch({ type: 'SELECT', index: r * SIZE + c })
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [dispatch, selected])

  const handleSelect = useCallback(
    (index: number) => dispatch({ type: 'SELECT', index }),
    [dispatch],
  )
  const handleInput = useCallback(
    (value: number) => dispatch({ type: 'INPUT', value }),
    [dispatch],
  )
  const handleDifficulty = useCallback(
    (d: Difficulty) => dispatch({ type: 'NEW_GAME', difficulty: d }),
    [dispatch],
  )

  return (
    <div className="app">
      <header className="header">
        <h1 className="header__title">
          <span aria-hidden="true">🦊</span> Kinder-Sudoku
        </h1>
        <p className="header__subtitle">
          Fülle jede Reihe, Spalte und jedes Kästchen mit 1, 2, 3, 4!
        </p>
      </header>

      <DifficultyPicker value={difficulty} onChange={handleDifficulty} />

      <main className="game">
        <Board board={board} puzzle={puzzle} selected={selected} onSelect={handleSelect} />

        <div className="panel">
          <NumberPad onInput={handleInput} disabled={!canEdit} />

          <Controls
            onUndo={() => dispatch({ type: 'UNDO' })}
            onErase={() => dispatch({ type: 'ERASE' })}
            onHint={() => dispatch({ type: 'HINT' })}
            onNewGame={() => dispatch({ type: 'NEW_GAME' })}
            canUndo={history.length > 0}
            canEdit={canEdit}
          />
        </div>
      </main>

      {status === 'won' && (
        <WinOverlay onPlayAgain={() => dispatch({ type: 'NEW_GAME' })} />
      )}
    </div>
  )
}
