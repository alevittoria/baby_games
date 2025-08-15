import { useNavigate } from 'react-router-dom'

function NumberGamePage() {
  const navigate = useNavigate()

  return (
    <div className="game-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Games
      </button>
      
      <div className="coming-soon-game">
        <h1>🔢 Number Game</h1>
        <div className="coming-soon-content">
          <div className="number-icon">🧮</div>
          <h2>Coming Soon!</h2>
          <p>This educational number game for babies is under development.</p>
          <p>Numbers and counting fun awaits!</p>
        </div>
      </div>
    </div>
  )
}

export default NumberGamePage