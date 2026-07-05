import { describe, expect, it } from 'vitest'
import {
  CELLS,
  countSolutions,
  findConflicts,
  generatePuzzle,
  generateSolution,
  isSolved,
} from './sudoku'
import type { Difficulty } from '../types'

describe('generateSolution', () => {
  it('produces a full, valid, unique grid', () => {
    for (let n = 0; n < 20; n++) {
      const solution = generateSolution()
      expect(solution).toHaveLength(CELLS)
      expect(solution.includes(0)).toBe(false)
      expect(isSolved(solution)).toBe(true)
      expect(countSolutions(solution)).toBe(1)
    }
  })
})

describe('generatePuzzle', () => {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard']
  for (const difficulty of difficulties) {
    it(`(${difficulty}) has exactly one solution and matches its solution`, () => {
      for (let n = 0; n < 15; n++) {
        const { puzzle, solution } = generatePuzzle(difficulty)
        expect(countSolutions(puzzle, 2)).toBe(1)
        expect(isSolved(solution)).toBe(true)
        // Every given must agree with the solution.
        puzzle.forEach((v, i) => {
          if (v !== 0) expect(solution[i]).toBe(v)
        })
      }
    })
  }

  it('leaves at least one empty cell to solve', () => {
    const { puzzle } = generatePuzzle('easy')
    expect(puzzle.includes(0)).toBe(true)
  })
})

describe('findConflicts', () => {
  it('flags duplicate values in a row', () => {
    const board = new Array(CELLS).fill(0)
    board[0] = 3
    board[1] = 3 // same row
    const conflicts = findConflicts(board)
    expect(conflicts.has(0)).toBe(true)
    expect(conflicts.has(1)).toBe(true)
  })

  it('flags duplicates in a column and box, ignores empties', () => {
    const board = new Array(CELLS).fill(0)
    board[0] = 2
    board[4] = 2 // same column
    board[5] = 2 // same box as index 0
    const conflicts = findConflicts(board)
    expect(conflicts.size).toBe(3)
  })

  it('reports no conflicts for a solved board', () => {
    const solution = generateSolution()
    expect(findConflicts(solution).size).toBe(0)
  })
})

describe('isSolved', () => {
  it('is false for an incomplete or conflicting board', () => {
    const board = new Array(CELLS).fill(0)
    expect(isSolved(board)).toBe(false)
    board.fill(1)
    expect(isSolved(board)).toBe(false)
  })
})
