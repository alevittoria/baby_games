import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageToggle from '../components/LanguageToggle'

function HomePage() {
  const navigate = useNavigate()
  const { t } = useLanguage()

  const games = [
    {
      id: 'animals',
      title: t({ it: '🐾 Scoperta degli Animali', en: '🐾 Animal Discovery' }),
      description: t({ it: 'Impara tutto sugli animali fantastici!', en: 'Learn about amazing animals!' }),
      path: '/animals',
      available: true
    },
    {
      id: 'music',
      title: t({ it: '🎵 Gioco Musicale', en: '🎵 Music Game' }),
      description: t({ it: 'Prossimamente!', en: 'Coming Soon!' }),
      path: '/music',
      available: false
    },
    {
      id: 'colors',
      title: t({ it: '🌈 Gioco dei Colori', en: '🌈 Color Game' }),
      description: t({ it: 'Prossimamente!', en: 'Coming Soon!' }),
      path: '/colors',
      available: false
    },
    {
      id: 'numbers',
      title: t({ it: '🔢 Gioco dei Numeri', en: '🔢 Number Game' }),
      description: t({ it: 'Prossimamente!', en: 'Coming Soon!' }),
      path: '/numbers',
      available: false
    }
  ]

  const handleGameClick = (game) => {
    if (game.available) {
      navigate(game.path)
    }
  }

  return (
    <div className="home-page">
      <header className="app-header">
        <div className="header-content">
          <h1>{t({ it: '🎮 Giochi per Bambini', en: '🎮 Baby Games Hub' })}</h1>
          <p>{t({ it: 'Giochi divertenti ed educativi per i più piccoli!', en: 'Fun and educational games for little ones!' })}</p>
        </div>
        <LanguageToggle />
      </header>
      
      <main className="games-grid">
        {games.map((game) => (
          <div 
            key={game.id}
            className={`game-card ${!game.available ? 'placeholder' : 'available'}`}
            onClick={() => handleGameClick(game)}
          >
            <h3>{game.title}</h3>
            <p>{game.description}</p>
            {game.available && (
              <div className="play-indicator">
                <span>{t({ it: 'Clicca per Giocare!', en: 'Click to Play!' })}</span>
              </div>
            )}
          </div>
        ))}
      </main>
    </div>
  )
}

export default HomePage