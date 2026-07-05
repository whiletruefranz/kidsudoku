/** A board is a flat array of 16 cells (4x4). 0 means empty; 1-4 are the digits. */
export type Board = number[]

export type Difficulty = 'easy' | 'medium' | 'hard'

export type GameStatus = 'playing' | 'won'

export interface GameState {
  /** The starting puzzle. Non-zero cells are "givens" and are locked. */
  puzzle: Board
  /** The player's current board. */
  board: Board
  /** The full, correct solution (used for hints and win checks). */
  solution: Board
  /** Index (0-15) of the currently selected cell, or null. */
  selected: number | null
  difficulty: Difficulty
  /** Snapshots of previous boards, for undo. */
  history: Board[]
  status: GameStatus
}
