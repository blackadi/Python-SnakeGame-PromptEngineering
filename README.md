# 🐍 Snake Game - Complete Documentation

A modern, web-based implementation of the classic Snake game built with vanilla JavaScript, HTML5 Canvas, and CSS3.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Game Architecture](#game-architecture)
- [Customization Guide](#customization-guide)
- [Advanced Modifications](#advanced-modifications)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## 🎮 Overview

This Snake game is designed with modularity and customization in mind. The codebase is separated into three main files:
- **HTML** - Structure and layout
- **CSS** - Visual styling and design
- **JavaScript** - Game logic and mechanics

### Features
- ✅ Classic Snake gameplay
- ✅ Responsive design (works on desktop and mobile)
- ✅ Smooth animations
- ✅ Score tracking
- ✅ Game over screen with restart functionality
- ✅ Keyboard controls (Arrow keys and WASD)
- ✅ Clean, documented code

---

## 📁 Project Structure

```
snake-game/
│
├── index.html          # Main HTML structure
├── style.css           # All visual styling
├── game.js             # Game logic and mechanics
└── README.md           # This documentation file
```

### File Responsibilities

| File | Purpose | What to Edit |
|------|---------|--------------|
| `index.html` | Page structure | Add new UI elements, change layout |
| `style.css` | Visual design | Colors, sizes, animations, positioning |
| `game.js` | Game logic | Speed, controls, collision, scoring |

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime, Notepad++, etc.)

### Installation

1. **Download all files** to the same folder:
   ```
   snake-game/
   ├── index.html
   ├── style.css
   └── game.js
   ```

2. **Open `index.html`** in your web browser:
   - Double-click the file, OR
   - Right-click → "Open with" → Choose browser, OR
   - Drag and drop into browser window

3. **Start playing!** Use arrow keys or WASD to control the snake.

### Controls
- **Arrow Keys** or **WASD** - Move snake
- **Space** - Restart after game over

---

## 🏗️ Game Architecture

### Overview of Game Flow

```
Game Initialization
    ↓
Create Snake (3 segments, moving right)
    ↓
Spawn Food (random position)
    ↓
┌─────────────────────────────────┐
│   GAME LOOP (runs at 10 FPS)   │
│                                  │
│  1. Handle Input                │
│     └─ Change direction         │
│                                  │
│  2. Update Game State           │
│     ├─ Move snake               │
│     ├─ Check food collision     │
│     │   └─ Grow snake, update   │
│     │      score, spawn new food│
│     └─ Check game over          │
│        ├─ Wall collision        │
│        └─ Self collision        │
│                                  │
│  3. Render Graphics             │
│     ├─ Draw background & grid   │
│     ├─ Draw food                │
│     └─ Draw snake               │
│                                  │
└─────────────────────────────────┘
         ↓ (if game over)
    Show Game Over Screen
         ↓
    Wait for Restart
```

### Class Structure

#### 1. **Snake Class** (`game.js`)
Manages snake behavior and state.

**Properties:**
- `body` - Array of {x, y} coordinates for each segment
- `direction` - Current movement direction
- `nextDirection` - Queued direction change
- `growPending` - Flag for growth on next move

**Methods:**
- `reset()` - Initialize snake to starting position
- `move()` - Move snake one step in current direction
- `grow()` - Add segment on next move
- `changeDirection(newDirection)` - Update direction (prevents 180° turns)
- `checkWallCollision()` - Detect if snake hit wall
- `checkSelfCollision()` - Detect if snake hit itself
- `draw()` - Render snake on canvas

#### 2. **Food Class** (`game.js`)
Handles food placement and rendering.

**Properties:**
- `position` - {x, y} coordinate of food

**Methods:**
- `respawn(snakeBody)` - Generate new random position (not on snake)
- `draw()` - Render food on canvas

#### 3. **Game Class** (`game.js`)
Main game controller.

**Properties:**
- `snake` - Snake instance
- `food` - Food instance
- `score` - Current score
- `gameOver` - Game state flag
- `gameLoop` - setInterval reference

**Methods:**
- `setupControls()` - Attach keyboard event listeners
- `update()` - Update game state each frame
- `draw()` - Render all game elements
- `endGame()` - Handle game over
- `restart()` - Reset and restart game
- `start()` - Begin game loop

---

## 🎨 Customization Guide

### Quick Customizations

#### Change Game Speed
**File:** `game.js`  
**Location:** Line ~25

```javascript
const CONFIG = {
    FPS: 10,  // Change this number
    // 5 = Slow, 10 = Normal, 15 = Fast, 20 = Very Fast
```

#### Change Colors
**File:** `game.js`  
**Location:** Line ~29-35

```javascript
COLORS: {
    BACKGROUND: '#1a1a1a',  // Canvas background (dark gray)
    GRID: '#2a2a2a',        // Grid lines (lighter gray)
    SNAKE_HEAD: '#00ff00',  // Snake head (bright green)
    SNAKE_BODY: '#00cc00',  // Snake body (darker green)
    FOOD: '#ff0000'         // Food (red)
}
```

**Color Format:** Hex codes (`#RRGGBB`) or RGB (`rgb(255, 0, 0)`)

#### Change UI Colors
**File:** `style.css`  
**Location:** Line ~21

```css
/* Background gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Change these hex codes to any color you want */
```

**Popular color gradients:**
- Ocean: `#2E3192 0%, #1BFFFF 100%`
- Sunset: `#FF416C 0%, #FF4B2B 100%`
- Forest: `#134E5E 0%, #71B280 100%`

#### Change Grid Size
**File:** `game.js`  
**Location:** Line ~23

```javascript
const CONFIG = {
    GRID_SIZE: 20,  // Size in pixels
    // 10 = Small cells (harder), 20 = Normal, 30 = Large (easier)
```

#### Change Starting Snake Length
**File:** `game.js`  
**Location:** Line ~62-66

```javascript
this.body = [
    {x: startX, y: startY},
    {x: startX - 1, y: startY},
    {x: startX - 2, y: startY},
    // Add more lines for longer starting snake:
    // {x: startX - 3, y: startY},
    // {x: startX - 4, y: startY},
];
```

#### Change Points Per Food
**File:** `game.js`  
**Location:** Line ~26

```javascript
const CONFIG = {
    POINTS_PER_FOOD: 10,  // Change to any number
```

---

## 🔧 Advanced Modifications

### 1. Add Wrap-Around Walls

Instead of game over when hitting walls, snake appears on opposite side.

**File:** `game.js`  
**Location:** `Snake.checkWallCollision()` method (Line ~120)

**Replace:**
```javascript
checkWallCollision() {
    const head = this.body[0];
    return head.x < 0 || 
           head.x >= CONFIG.TILE_COUNT || 
           head.y < 0 || 
           head.y >= CONFIG.TILE_COUNT;
}
```

**With:**
```javascript
checkWallCollision() {
    const head = this.body[0];
    
    // Wrap around horizontally
    if (head.x < 0) head.x = CONFIG.TILE_COUNT - 1;
    if (head.x >= CONFIG.TILE_COUNT) head.x = 0;
    
    // Wrap around vertically
    if (head.y < 0) head.y = CONFIG.TILE_COUNT - 1;
    if (head.y >= CONFIG.TILE_COUNT) head.y = 0;
    
    return false; // Never game over from walls
}
```

### 2. Add Progressive Speed Increase

Game gets faster as score increases.

**File:** `game.js`  
**Location:** `Game.update()` method (Line ~286)

**Add after score update:**
```javascript
if (head.x === this.food.position.x && head.y === this.food.position.y) {
    this.snake.grow();
    this.score += CONFIG.POINTS_PER_FOOD;
    scoreElement.textContent = this.score;
    this.food.respawn(this.snake.body);
    
    // ADD THIS: Increase speed every 50 points
    if (this.score % 50 === 0) {
        clearInterval(this.gameLoop);
        CONFIG.FPS += 2; // Increase speed
        this.start(); // Restart loop with new speed
    }
}
```

### 3. Add High Score Tracking

Save and display best score using localStorage.

**File:** `game.js`  
**Location:** Add to `Game` class

**Add method:**
```javascript
getHighScore() {
    return parseInt(localStorage.getItem('snakeHighScore') || '0');
}

saveHighScore(score) {
    const highScore = this.getHighScore();
    if (score > highScore) {
        localStorage.setItem('snakeHighScore', score.toString());
        return true; // New high score!
    }
    return false;
}
```

**Modify `endGame()` method:**
```javascript
endGame() {
    this.gameOver = true;
    clearInterval(this.gameLoop);
    
    const isNewHighScore = this.saveHighScore(this.score);
    const highScore = this.getHighScore();
    
    finalScoreElement.textContent = `Your Score: ${this.score}`;
    if (isNewHighScore) {
        finalScoreElement.textContent += ` 🎉 NEW HIGH SCORE!`;
    } else {
        finalScoreElement.textContent += `\nHigh Score: ${highScore}`;
    }
    
    gameOverScreen.classList.add('show');
}
```

### 4. Add Obstacles

Place immovable obstacles on the game board.

**File:** `game.js`  
**Location:** Add new Obstacle class

```javascript
class Obstacle {
    constructor() {
        this.positions = [];
        this.generate();
    }
    
    generate() {
        // Add 5 random obstacles
        for (let i = 0; i < 5; i++) {
            this.positions.push({
                x: Math.floor(Math.random() * CONFIG.TILE_COUNT),
                y: Math.floor(Math.random() * CONFIG.TILE_COUNT)
            });
        }
    }
    
    checkCollision(position) {
        return this.positions.some(obs => 
            obs.x === position.x && obs.y === position.y
        );
    }
    
    draw() {
        ctx.fillStyle = '#888888';
        this.positions.forEach(obs => {
            ctx.fillRect(
                obs.x * CONFIG.GRID_SIZE + 1,
                obs.y * CONFIG.GRID_SIZE + 1,
                CONFIG.GRID_SIZE - 2,
                CONFIG.GRID_SIZE - 2
            );
        });
    }
}
```

**Add to Game class:**
```javascript
constructor() {
    this.snake = new Snake();
    this.food = new Food();
    this.obstacles = new Obstacle(); // ADD THIS
    // ... rest of code
}

update() {
    // ... existing code ...
    
    // Check obstacle collision (add to game over conditions)
    if (this.snake.checkWallCollision() || 
        this.snake.checkSelfCollision() ||
        this.obstacles.checkCollision(this.snake.body[0])) {
        this.endGame();
    }
}

draw() {
    // ... existing code ...
    this.obstacles.draw(); // ADD THIS
    this.food.draw();
    this.snake.draw();
}
```

### 5. Add Touch Controls for Mobile

**File:** `game.js`  
**Location:** Add to `setupControls()` method

```javascript
setupControls() {
    // ... existing keyboard controls ...
    
    // Touch controls
    let touchStartX = 0;
    let touchStartY = 0;
    
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    canvas.addEventListener('touchend', (e) => {
        if (this.gameOver) return;
        
        e.preventDefault();
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // Determine swipe direction
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // Horizontal swipe
            if (deltaX > 0) {
                this.snake.changeDirection({x: 1, y: 0}); // Right
            } else {
                this.snake.changeDirection({x: -1, y: 0}); // Left
            }
        } else {
            // Vertical swipe
            if (deltaY > 0) {
                this.snake.changeDirection({x: 0, y: 1}); // Down
            } else {
                this.snake.changeDirection({x: 0, y: -1}); // Up
            }
        }
    });
}
```

### 6. Add Sound Effects

**File:** `game.js`  
**Location:** Add at top of file

```javascript
// Create audio context and sounds
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playEatSound() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 500;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function playGameOverSound() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 200;
    oscillator.type = 'sawtooth';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}
```

**Call in appropriate places:**
```javascript
// In update() when eating food:
if (head.x === this.food.position.x && head.y === this.food.position.y) {
    playEatSound(); // ADD THIS
    this.snake.grow();
    // ... rest of code
}

// In endGame():
endGame() {
    playGameOverSound(); // ADD THIS
    this.gameOver = true;
    // ... rest of code
}
```

---

## 🌐 Deployment

### Option 1: GitHub Pages (Free)

1. **Create GitHub repository:**
   - Go to github.com → New repository
   - Name it: `snake-game`

2. **Upload files:**
   ```bash
   cd your-project-folder
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/snake-game.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings
   - Click "Pages" in sidebar
   - Source: Select "main" branch
   - Save

4. **Access your game:**
   - URL: `https://YOUR_USERNAME.github.io/snake-game/`

### Option 2: Netlify (Drag & Drop)

1. Go to: https://app.netlify.com/drop
2. Drag all three files (HTML, CSS, JS) into browser
3. Get instant URL: `https://random-name.netlify.app`
4. (Optional) Change site name in settings

### Option 3: Local Web Server

```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

---

## 🐛 Troubleshooting

### Game doesn't load
- **Check:** All three files (HTML, CSS, JS) in same folder
- **Check:** File names match exactly (case-sensitive)
- **Solution:** Open browser console (F12) and check for errors

### Snake moves too fast/slow
- **Location:** `game.js` line ~25
- **Fix:** Adjust `FPS` value (lower = slower, higher = faster)

### Controls don't work
- **Check:** Click on game canvas first to focus
- **Check:** Browser console (F12) for JavaScript errors
- **Solution:** Refresh page and try again

### Food spawns on snake
- This should be prevented by the code, but if it happens:
- **Location:** `game.js` → `Food.respawn()` method
- **Check:** Logic that prevents spawn on snake body

### Game over screen not centered
- **Location:** `style.css` → `#gameOverScreen` styles
- **Check:** `position: fixed` and transform values

---

## 📚 Learning Resources

### Understanding Canvas
- [MDN Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)
- Canvas is used for drawing graphics in real-time

### JavaScript Classes
- [MDN Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- Object-oriented programming structure

### Game Loop Pattern
- The game continuously runs: Update → Render → Repeat
- Uses `setInterval` to maintain consistent frame rate

---

## 🤝 Contributing

Feel free to fork and improve this game! Some ideas:
- Power-ups (speed boost, invincibility)
- Multiple difficulty levels
- Different game modes (time attack, infinite)
- Multiplayer support
- Leaderboards
- Better graphics/animations

---

## 📝 License

This project is open source and available for educational purposes. Feel free to use, modify, and distribute.

---

## 🎯 Quick Reference

### Common Tasks

| Task | File | Line | What to Change |
|------|------|------|----------------|
| Change speed | game.js | ~25 | `FPS` value |
| Change colors | game.js | ~29 | `COLORS` object |
| Change UI colors | style.css | ~21 | Background gradient |
| Add obstacles | game.js | New class | See advanced section |
| Add sounds | game.js | Top | See advanced section |
| High score | game.js | Game class | See advanced section |

---

**Happy Coding! 🚀**

For questions or issues, check the troubleshooting section or review the commented code in `game.js`.