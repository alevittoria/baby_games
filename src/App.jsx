import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import HomePage from './pages/HomePage'
import AnimalGamePage from './pages/AnimalGamePage'
import MusicGamePage from './pages/MusicGamePage'
import ColorGamePage from './pages/ColorGamePage'
import NumberGamePage from './pages/NumberGamePage'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/animals" element={<AnimalGamePage />} />
            <Route path="/music" element={<MusicGamePage />} />
            <Route path="/colors" element={<ColorGamePage />} />
            <Route path="/numbers" element={<NumberGamePage />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App
