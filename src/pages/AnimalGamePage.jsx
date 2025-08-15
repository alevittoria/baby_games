import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageToggle from '../components/LanguageToggle'
import animalsData from '../data/animals.json'

function AnimalGamePage() {
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const [currentAnimal, setCurrentAnimal] = useState(null)
  const [originalAnimalData, setOriginalAnimalData] = useState(null)
  const [animalImage, setAnimalImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const lastActionTime = useRef(0)
  const [showSlowDownMessage, setShowSlowDownMessage] = useState(false)

  // Get animal data from local JSON
  const getRandomAnimal = () => {
    const randomIndex = Math.floor(Math.random() * animalsData.length)
    return animalsData[randomIndex]
  }

  // Format animal data for display with selected language
  const formatAnimalData = (animal) => {
    return {
      name: animal.name[language],
      characteristics: {
        habitat: animal.characteristics.habitat[language],
        diet: animal.characteristics.diet[language],
        most_distinctive_feature: animal.characteristics.most_distinctive_feature[language]
      }
    }
  }

  // Function to fetch an animal image based on the animal name
  const fetchAnimalImage = async (animalName) => {
    try {
      const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;
      
      if (!PEXELS_API_KEY || PEXELS_API_KEY === 'YOUR_PEXELS_API_KEY_HERE') {
        console.warn('Pexels API key not configured. Using placeholder image.');
        setAnimalImage('https://via.placeholder.com/300x200/667eea/white?text=🐾+' + encodeURIComponent(animalName));
        return;
      }
      
      // Try multiple search strategies for better accuracy
      const searchQueries = [
        `${animalName} animal wildlife`, // Most specific
        `${animalName} wild animal`, // Alternative specific
        `${animalName} animal`, // Basic specific
        animalName // Simple name
      ];
      
      for (const query of searchQueries) {
        const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=3`, {
          headers: {
            'Authorization': PEXELS_API_KEY
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.photos && data.photos.length > 0) {
            // Use the first photo from the results
            setAnimalImage(data.photos[0].src.medium);
            return;
          }
        }
      }
      
      // Final fallback: generic animal search
      const fallbackResponse = await fetch(`https://api.pexels.com/v1/search?query=wild animal nature&per_page=1`, {
        headers: {
          'Authorization': PEXELS_API_KEY
        }
      });
      
      if (fallbackResponse.ok) {
        const fallbackData = await fallbackResponse.json();
        if (fallbackData.photos && fallbackData.photos.length > 0) {
          setAnimalImage(fallbackData.photos[0].src.medium);
          return;
        }
      }
      
      setAnimalImage('https://via.placeholder.com/300x200/667eea/white?text=🐾+' + encodeURIComponent(animalName));
      
    } catch (error) {
      console.error('Error fetching animal image:', error);
      setAnimalImage('https://via.placeholder.com/300x200/667eea/white?text=🐾+' + encodeURIComponent(animalName));
    }
  };

  const loadAnimal = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // Get random animal from local data
      const randomAnimal = getRandomAnimal()
      const formattedAnimal = formatAnimalData(randomAnimal)
      
      setOriginalAnimalData(randomAnimal)
      setCurrentAnimal(formattedAnimal)
      
      // Fetch animal image using English name
      await fetchAnimalImage(randomAnimal.name.en.toLowerCase())
      
    } catch (error) {
      console.error('Error loading animal:', error)
      setError('Errore nel caricamento dell\'animale / Error loading animal')
    } finally {
      setLoading(false)
    }
  }

  const showNextAnimal = () => {
    const now = Date.now()
    const timeSinceLastAction = now - lastActionTime.current
    
    // Prevent multiple clicks within 3 seconds (3000ms)
    if (timeSinceLastAction < 3000) {
      // Show gentle message for babies
      setShowSlowDownMessage(true)
      setTimeout(() => setShowSlowDownMessage(false), 2000)
      return
    }
    
    lastActionTime.current = now
    setShowSlowDownMessage(false)
    loadAnimal()
  }

  useEffect(() => {
    const handleKeyPress = (event) => {
      showNextAnimal()
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  // Load first animal on component mount
  useEffect(() => {
    loadAnimal()
  }, [])

  // Reload animal data when language changes
  useEffect(() => {
    if (originalAnimalData) {
      setCurrentAnimal(formatAnimalData(originalAnimalData))
    }
  }, [language])

  return (
    <div className="game-page">
      <div className="game-header">
        <button className="back-button" onClick={() => navigate('/')}>
          {t({ it: '← Torna ai Giochi', en: '← Back to Games' })}
        </button>
        <LanguageToggle />
      </div>

      <div className="animal-game">
        <h1>{t({ it: '🐾 Gioco di Scoperta degli Animali', en: '🐾 Animal Discovery Game' })}</h1>
        <p className="instruction">
          {t({ it: 'Premi qualsiasi tasto per vedere un nuovo animale!', en: 'Press any key to see a new animal!' })}
        </p>
        
        {loading && <div className="loading">{t({ it: 'Caricamento animale...', en: 'Loading animal...' })}</div>}
        
        {currentAnimal && (
        <div className="animal-card">
          <div className="animal-image-section">
            {animalImage && (
              <>
                <div className="animal-image-container">
                  <img 
                    src={animalImage} 
                    alt={`${currentAnimal.name} photo`} 
                    className="animal-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200/667eea/white?text=🐾+' + encodeURIComponent(currentAnimal.name)
                    }}
                  />
                </div>
                {!animalImage.includes('placeholder') && (
                  <div className="image-attribution">
                    <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">
                      Photo powered by Pexels
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
          <div className="animal-content-section">
            <h3 className="animal-name">{currentAnimal.name}</h3>
            {currentAnimal.characteristics && (
              <div className="animal-info">
                {currentAnimal.characteristics.habitat && (
                  <p><strong>{t({ it: 'Habitat:', en: 'Habitat:' })}</strong> {currentAnimal.characteristics.habitat}</p>
                )}
                {currentAnimal.characteristics.diet && (
                  <p><strong>{t({ it: 'Dieta:', en: 'Diet:' })}</strong> {currentAnimal.characteristics.diet}</p>
                )}
                {currentAnimal.characteristics.most_distinctive_feature && (
                  <p><strong>{t({ it: 'Caratteristica Speciale:', en: 'Special Feature:' })}</strong> {currentAnimal.characteristics.most_distinctive_feature}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

        {error && <div className="error-message">{error}</div>}
        
      {showSlowDownMessage && (
        <div className="snackbar-overlay">
          <div className="snackbar-message">
            <p>🐌 {t({ it: 'Piano piano! Aspetta un pochino... 🤗', en: 'Slow down! Wait a little bit... 🤗' })}</p>
          </div>
        </div>
      )}

        <button className="next-button" onClick={showNextAnimal}>
          {t({ it: 'Prossimo Animale 🐾', en: 'Next Animal 🐾' })}
        </button>
      </div>
    </div>
  )
}

export default AnimalGamePage