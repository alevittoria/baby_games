import { useNavigate } from 'react-router-dom'

function ColorGamePage() {
  const navigate = useNavigate()

  return (
    <div className="game-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Games
      </button>
      
      <div className="coming-soon-game">
        <h1>🌈 Color Game</h1>
        <div className="coming-soon-content">
          <div className="color-icon">🎨</div>
          <h2>Coming Soon!</h2>
          <p>This colorful game for babies is under development.</p>
          <p>Get ready to explore the rainbow!</p>
        </div>
      </div>
    </div>
  )
}

export default ColorGamePage