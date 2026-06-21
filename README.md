# 🎲 Dice Game

A fun and interactive two-player dice game built with vanilla JavaScript, HTML5, and CSS3. Roll the dice, compete with a friend, and see who wins!

## 🎮 Live Demo

Play the game here: [Dice Game](https://gurveersingh8806.github.io/Dice-Game/)

## 📋 How to Play

1. **Open the game** in your web browser
2. **Click "Refresh Me"** or refresh the page to roll the dice
3. Each player gets a random dice roll (1-6)
4. **The player with the higher number wins!**
5. **Tie?** The game will say "Try Again..."
6. Refresh to play another round!

## ✨ Features

- 🎯 Simple and intuitive gameplay
- 🎨 Beautiful gradient dark theme with vibrant colors
- 🎲 Realistic dice images (1-6)
- ⚡ Instant results after each roll
- 📱 Responsive design
- 🔄 Play unlimited rounds

## 🛠️ Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and layout
- **JavaScript (Vanilla)** - Game logic and interactivity
- **Google Fonts** - Indie Flower & Lobster fonts
- **GitHub Pages** - Hosting

## 📁 Project Structure

```
Dice-Game/
├── index.html      # Main HTML file
├── styles.css      # Styling
├── index.js        # Game logic
├── dice1.png       # Dice image (1)
├── dice2.png       # Dice image (2)
├── dice3.png       # Dice image (3)
├── dice4.png       # Dice image (4)
├── dice5.png       # Dice image (5)
├── dice6.png       # Dice image (6)
└── README.md       # This file
```

## 🚀 Getting Started

### Clone the Repository
```bash
git clone https://github.com/gurveersingh8806/Dice-Game.git
cd Dice-Game
```

### Open Locally
Simply open `index.html` in your web browser, or use a local server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`

## 💡 How It Works

1. **Random Number Generation** - JavaScript `Math.random()` generates a number between 1-6 for each player
2. **Image Mapping** - The random number is mapped to the corresponding dice image
3. **Comparison Logic** - The game compares both numbers and displays the winner
4. **DOM Manipulation** - Results are dynamically updated in the HTML

## 🔧 Code Highlights

### Game Logic (index.js)
- Generates random dice values (1-6)
- Loads corresponding dice images
- Compares values and declares winner
- Updates heading with results

### Styling (styles.css)
- Dark theme (`#393E46` background)
- Neon green text (`#4ECCA3`)
- Centered layout with responsive design
- Custom fonts for visual appeal

## 📸 Screenshot

A two-player dice game interface with:
- Large "Refresh Me" heading
- Two dice displays (Player 1 & Player 2)
- Responsive layout
- Dark theme with vibrant colors

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ DOM manipulation with vanilla JavaScript
- ✅ Event handling (page load)
- ✅ Conditional logic (if/else statements)
- ✅ CSS styling and layout
- ✅ HTML semantic structure
- ✅ GitHub Pages deployment

## 🤝 Contributing

Feel free to fork this project and make improvements! Some ideas:
- Add sound effects
- Implement scoring/leaderboard
- Add animations
- Multiplayer rounds feature

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Gurveer Singh**
- GitHub: [@gurveersingh8806](https://github.com/gurveersingh8806)

---

**Enjoy playing! 🎲✨**
