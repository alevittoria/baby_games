import { useNavigate } from 'react-router-dom'

function MusicGamePage() {
  const navigate = useNavigate()

  return (
    <div className="game-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Games
      </button>
      
      <div className="coming-soon-game">
        <h1>🎵 Music Game</h1>
        <div className="coming-soon-content">
          <div className="music-icon">🎼</div>
          <h2>Coming Soon!</h2>
          <p>This exciting music game for babies is under development.</p>
          <p>Stay tuned for musical fun and learning!</p>
        </div>
      </div>
    </div>
  )
}

export default MusicGamePage