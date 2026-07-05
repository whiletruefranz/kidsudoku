import type { Board, Difficulty } from '../types'

/**
 * Pure logic for a 4x4 sudoku.
 *
 * The board is a flat array of 16 numbers, indexed `row * 4 + col`.
 * Values are 1-4, or 0 for an empty cell. Each row, column, and 2x2 box
 * must contain each of 1-4 exactly once.
 */

export const SIZE = 4
export const CELLS = SIZE * SIZE // 16
export const DIGITS = [1, 2, 3, 4] as const

/** Number of pre-filled cells ("givens") per difficulty. */
const GIVENS: Record<Difficulty, number> = {
  easy: 10,
  medium: 8,
  hard: 6,
}

export function rowOf(index: number): number {
  return Math.floor(index / SIZE)
}

export function colOf(index: number): number {
  return index % SIZE
}

export function boxOf(index: number): number {
  const r = rowOf(index)
  const c = colOf(index)
  return Math.floor(r / 2) * 2 + Math.floor(c / 2)
}

/** Fisher-Yates shuffle, returning a new array. */
function shuffled<T>(items: readonly T[]): T[] {
  const arr = items.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/** True if placing `value` at `index` keeps the board valid. */
export function canPlace(board: Board, index: number, value: number): boolean {
  const r = rowOf(index)
  const c = colOf(index)
  const b = boxOf(index)
  for (let i = 0; i < CELLS; i++) {
    if (i === index) continue
    if (board[i] !== value) continue
    if (rowOf(i) === r || colOf(i) === c || boxOf(i) === b) return false
  }
  return true
}

/** Index of the first empty (0) cell, or -1 if the board is full. */
function firstEmpty(board: Board): number {
  return board.indexOf(0)
}

/**
 * Fill the board in place using randomized backtracking.
 * Returns true on success (always succeeds for a solvable start).
 */
function fill(board: Board): boolean {
  const index = firstEmpty(board)
  if (index === -1) return true
  for (const value of shuffled(DIGITS)) {
    if (canPlace(board, index, value)) {
      board[index] = value
      if (fill(board)) return true
      board[index] = 0
    }
  }
  return false
}

/** Produce a random, complete, valid 4x4 grid. */
export function generateSolution(): Board {
  const board: Board = new Array(CELLS).fill(0)
  fill(board)
  return board
}

/**
 * Count solutions for a (partial) board, stopping once `cap` is reached.
 * Used to check for a unique solution (cap = 2).
 */
export function countSolutions(board: Board, cap = 2): number {
  const work = board.slice()
  let count = 0

  const solve = (): void => {
    if (count >= cap) return
    const index = firstEmpty(work)
    if (index === -1) {
      count++
      return
    }
    for (const value of DIGITS) {
      if (canPlace(work, index, value)) {
        work[index] = value
        solve()
        work[index] = 0
        if (count >= cap) return
      }
    }
  }

  solve()
  return count
}

/**
 * Generate a puzzle with a unique solution by removing cells from a full
 * solution while the solution stays unique, down to the difficulty's target
 * number of givens.
 */
export function generatePuzzle(difficulty: Difficulty): {
  puzzle: Board
  solution: Board
} {
  const solution = generateSolution()
  const puzzle = solution.slice()
  const target = GIVENS[difficulty]

  for (const index of shuffled([...Array(CELLS).keys()])) {
    if (puzzle.filter((v) => v !== 0).length <= target) break
    const backup = puzzle[index]
    if (backup === 0) continue
    puzzle[index] = 0
    // Keep the removal only if the puzzle still has exactly one solution.
    if (countSolutions(puzzle, 2) !== 1) {
      puzzle[index] = backup
    }
  }

  return { puzzle, solution }
}

/**
 * Indices whose value duplicates another filled cell in the same row,
 * column, or box. Drives red "mistake" highlighting.
 */
export function findConflicts(board: Board): Set<number> {
  const conflicts = new Set<number>()
  for (let i = 0; i < CELLS; i++) {
    const v = board[i]
    if (v === 0) continue
    for (let j = i + 1; j < CELLS; j++) {
      if (board[j] !== v) continue
      if (rowOf(i) === rowOf(j) || colOf(i) === colOf(j) || boxOf(i) === boxOf(j)) {
        conflicts.add(i)
        conflicts.add(j)
      }
    }
  }
  return conflicts
}

/** True when the board is completely and correctly filled. */
export function isSolved(board: Board): boolean {
  if (board.includes(0)) return false
  return findConflicts(board).size === 0
}
