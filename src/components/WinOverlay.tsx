interface WinOverlayProps {
  onPlayAgain: () => void
}

// A handful of emoji sprinkled across the screen as simple confetti.
const CONFETTI = ['🎉', '⭐', '🌟', '🎊', '🥳', '🦊', '🌈', '💛', '✨', '🎈']

export function WinOverlay({ onPlayAgain }: WinOverlayProps) {
  return (
    <div className="win" role="dialog" aria-modal="true" aria-label="Gewonnen">
      <div className="win__confetti" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="win__piece"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 8) * 0.15}s`,
            }}
          >
            {CONFETTI[i % CONFETTI.length]}
          </span>
        ))}
      </div>
      <div className="win__card">
        <div className="win__emoji">🏆</div>
        <h2 className="win__title">Geschafft!</h2>
        <p className="win__text">Super gelöst!</p>
        <button type="button" className="win__button" onClick={onPlayAgain}>
          Nochmal spielen 🎲
        </button>
      </div>
    </div>
  )
}
