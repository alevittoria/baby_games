import { useLanguage } from '../contexts/LanguageContext'

function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button 
      className="language-toggle"
      onClick={toggleLanguage}
      title={language === 'it' ? 'Switch to English' : 'Passa all\'italiano'}
    >
      {language === 'it' ? '🇬🇧 EN' : '🇮🇹 IT'}
    </button>
  )
}

export default LanguageToggle