# 🎮 Baby Games Hub

A fun and educational web application lovingly created for my baby! 👶💕

This is a personal project made with love to provide interactive games that help with early learning and development. 

## 🌟 Features

### 🐾 Animal Discovery Game
- Interactive animal learning experience
- High-quality animal images from Pexels API
- Multilingual support (Italian/English)
- Learn about animal habitats, diets, and special features
- Keyboard interaction for easy navigation
- Responsive design for all screen sizes

### 🌍 Multilingual Support
- Full Italian and English language support
- Easy language switching with toggle button
- Localized content for all game elements

### 📱 Responsive Design
- Mobile-first approach
- Optimized for tablets and desktop
- Touch-friendly interface for young children

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd baby_games
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Pexels API key:
   ```
   VITE_PEXELS_API_KEY=your_pexels_api_key_here
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Built With

- **React 19** - Frontend framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **Pexels API** - High-quality animal images
- **CSS3** - Styling and responsive design

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   └── LanguageToggle.jsx
├── contexts/           # React contexts
│   └── LanguageContext.jsx
├── data/              # Local data files
│   └── animals.json   # Animal information database
├── pages/             # Page components
│   ├── HomePage.jsx
│   ├── AnimalGamePage.jsx
│   ├── ColorGamePage.jsx
│   ├── MusicGamePage.jsx
│   └── NumberGamePage.jsx
├── App.jsx            # Main application component
├── App.css           # Global styles
└── main.jsx          # Application entry point
```

## 🎯 Available Games

### ✅ Currently Available
- **Animal Discovery Game**: Learn about different animals with images and facts

### 🚧 Coming Soon
- **Music Game**: Musical learning and rhythm activities
- **Color Game**: Color recognition and learning
- **Number Game**: Basic counting and number recognition

## 🌐 API Integration

- **Pexels API**: Used for fetching high-quality animal images
- **Local JSON Data**: Animal information stored locally for fast access

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Pexels](https://www.pexels.com) for providing beautiful animal photography
- [Vite](https://vitejs.dev/) for the excellent development experience
- [React](https://reactjs.org/) for the powerful UI framework