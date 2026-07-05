import { useEffect, useReducer } from 'react'
import type { Board, Difficulty, GameState } from '../types'
import { generatePuzzle, isSolved } from '../lib/sudoku'

const STORAGE_KEY = 'kidsudoku:game'

type Action =
  | { type: 'SELECT'; index: number }
  | { type: 'INPUT'; value: number }
  | { type: 'ERASE' }
  | { type: 'UNDO' }
  | { type: 'HINT' }
  | { type: 'NEW_GAME'; difficulty?: Difficulty }

function newGame(difficulty: Difficulty): GameState {
  const { puzzle, solution } = generatePuzzle(difficulty)
  return {
    puzzle,
    board: puzzle.slice(),
    solution,
    selected: null,
    difficulty,
    history: [],
    status: 'playing',
  }
}

/** True if the cell at `index` is a locked given (part of the puzzle). */
function isGiven(state: GameState, index: number): boolean {
  return state.puzzle[index] !== 0
}

/** Apply a new board, recording the previous one for undo and checking for a win. */
function withBoard(state: GameState, board: Board): GameState {
  return {
    ...state,
    board,
    history: [...state.history, state.board],
    status: isSolved(board) ? 'won' : 'playing',
  }
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'SELECT':
      return { ...state, selected: action.index }

    case 'INPUT': {
      const { selected } = state
      if (selected === null || isGiven(state, selected) || state.status === 'won') return state
      if (state.board[selected] === action.value) return state // no-op, keeps undo clean
      const board = state.board.slice()
      board[selected] = action.value
      return withBoard(state, board)
    }

    case 'ERASE': {
      const { selected } = state
      if (selected === null || isGiven(state, selected) || state.status === 'won') return state
      if (state.board[selected] === 0) return state
      const board = state.board.slice()
      board[selected] = 0
      return withBoard(state, board)
    }

    case 'UNDO': {
      if (state.history.length === 0) return state
      const history = state.history.slice()
      const board = history.pop() as Board
      return { ...state, board, history, status: 'playing' }
    }

    case 'HINT': {
      if (state.status === 'won') return state
      // Prefer the selected empty cell; otherwise pick a random empty cell.
      const empties: number[] = []
      state.board.forEach((v, i) => {
        if (v === 0) empties.push(i)
      })
      if (empties.length === 0) return state
      const target =
        state.selected !== null && state.board[state.selected] === 0
          ? state.selected
          : empties[Math.floor(Math.random() * empties.length)]
      const board = state.board.slice()
      board[target] = state.solution[target]
      return { ...withBoard(state, board), selected: target }
    }

    case 'NEW_GAME':
      return newGame(action.difficulty ?? state.difficulty)

    default:
      return state
  }
}

function loadInitial(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as GameState
      // Light sanity check that the shape looks right.
      if (
        Array.isArray(saved.board) &&
        saved.board.length === 16 &&
        Array.isArray(saved.solution) &&
        Array.isArray(saved.puzzle)
      ) {
        return { ...saved, history: saved.history ?? [] }
      }
    }
  } catch {
    // ignore corrupt storage and start fresh
  }
  return newGame('easy')
}

export function useGame() {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // storage may be unavailable (private mode); ignore
    }
  }, [state])

  return { state, dispatch }
}

export type { Action }
