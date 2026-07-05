interface ControlsProps {
  onUndo: () => void
  onErase: () => void
  onHint: () => void
  onNewGame: () => void
  canUndo: boolean
  canEdit: boolean
}

export function Controls({
  onUndo,
  onErase,
  onHint,
  onNewGame,
  canUndo,
  canEdit,
}: ControlsProps) {
  return (
    <div className="controls">
      <button type="button" className="control" onClick={onUndo} disabled={!canUndo}>
        <span className="control__icon">↩️</span>
        <span>Zurück</span>
      </button>
      <button type="button" className="control" onClick={onErase} disabled={!canEdit}>
        <span className="control__icon">🧽</span>
        <span>Löschen</span>
      </button>
      <button type="button" className="control" onClick={onHint}>
        <span className="control__icon">💡</span>
        <span>Tipp</span>
      </button>
      <button type="button" className="control" onClick={onNewGame}>
        <span className="control__icon">🎲</span>
        <span>Neu</span>
      </button>
    </div>
  )
}
