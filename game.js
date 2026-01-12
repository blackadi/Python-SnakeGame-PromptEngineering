/* ============================================
   SNAKE GAME - GAME LOGIC
   ============================================
   This file contains all game mechanics.
   Modify game behavior, speed, and rules here.
   ============================================ */

/* ============================================
   DOM ELEMENTS - Get references to HTML elements
   ============================================ */
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreElement = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

/* ============================================
   GAME CONFIGURATION
   CUSTOMIZATION: Modify these constants to change game behavior
   ============================================ */
const CONFIG = {
    GRID_SIZE: 20,              // Size of each grid cell in pixels
    TILE_COUNT: 30,             // Number of tiles (calculated: canvas.width / GRID_SIZE)
    FPS: 10,                    // Game speed (frames per second) - Higher = Faster
    POINTS_PER_FOOD: 10,        // Points awarded for eating food
    
    // COLORS - Change these to modify game appearance
    COLORS: {
        BACKGROUND: '#1a1a1a',  // Canvas background
        GRID: '#2a2a2a',        // Grid lines
        SNAKE_HEAD: '#00ff00',  // Snake head color
        SNAKE_BODY: '#00cc00',  // Snake body color
        FOOD: '#ff0000'         // Food color
    }
};

CONFIG.TILE_COUNT = canvas.width / CONFIG.GRID_SIZE;

/* ============================================
   SNAKE CLASS
   Handles all snake-related logic and rendering
   ============================================ */
class Snake {
    constructor() {
        this.reset();
    }

    /**
     * Reset snake to initial state
     * CUSTOMIZATION: Modify starting position and length
     */
    reset() {
        const startX = Math.floor(CONFIG.TILE_COUNT / 2);
        const startY = Math.floor(CONFIG.TILE_COUNT / 2);
        
        // Initial snake body (3 segments)
        // CUSTOMIZATION: Add more segments for longer starting snake
        this.body = [
            {x: startX, y: startY},
            {x: startX - 1, y: startY},
            {x: startX - 2, y: startY}
        ];
        
        // Initial direction (moving right)
        this.direction = {x: 1, y: 0};
        this.nextDirection = {x: 1, y: 0};
        this.growPending = false;
    }

    /**
     * Move snake in current direction
     * Core movement logic
     */
    move() {
        // Update direction (prevents instant direction changes)
        this.direction = {...this.nextDirection};
        
        // Calculate new head position
        const head = this.body[0];
        const newHead = {
            x: head.x + this.direction.x,
            y: head.y + this.direction.y
        };

        // Add new head to front
        this.body.unshift(newHead);

        // Remove tail unless growing
        if (!this.growPending) {
            this.body.pop();
        } else {
            this.growPending = false;
        }
    }

    /**
     * Mark snake for growth on next move
     */
    grow() {
        this.growPending = true;
    }

    /**
     * Change snake direction
     * Prevents 180-degree turns (moving backwards into itself)
     * @param {Object} newDirection - {x, y} direction vector
     */
    changeDirection(newDirection) {
        // Check if trying to move in opposite direction
        if (newDirection.x === -this.direction.x && newDirection.y === -this.direction.y) {
            return; // Ignore invalid direction change
        }
        this.nextDirection = newDirection;
    }

    /**
     * Check if snake hit the wall
     * CUSTOMIZATION: Modify for wrap-around walls or different boundaries
     * @returns {boolean} True if collision detected
     */
    checkWallCollision() {
        const head = this.body[0];
        return head.x < 0 || 
               head.x >= CONFIG.TILE_COUNT || 
               head.y < 0 || 
               head.y >= CONFIG.TILE_COUNT;
    }

    /**
     * Check if snake hit itself
     * @returns {boolean} True if collision detected
     */
    checkSelfCollision() {
        const head = this.body[0];
        // Check if head position matches any body segment (excluding head itself)
        return this.body.slice(1).some(segment => 
            segment.x === head.x && segment.y === head.y
        );
    }

    /**
     * Render snake on canvas
     * CUSTOMIZATION: Modify colors and rendering style
     */
    draw() {
        this.body.forEach((segment, index) => {
            // Different color for head vs body
            ctx.fillStyle = index === 0 ? CONFIG.COLORS.SNAKE_HEAD : CONFIG.COLORS.SNAKE_BODY;
            
            // Draw rectangle for each segment (with 1px gap)
            ctx.fillRect(
                segment.x * CONFIG.GRID_SIZE + 1,
                segment.y * CONFIG.GRID_SIZE + 1,
                CONFIG.GRID_SIZE - 2,
                CONFIG.GRID_SIZE - 2
            );
        });
    }
}

/* ============================================
   FOOD CLASS
   Handles food generation and rendering
   ============================================ */
class Food {
    constructor() {
        this.position = {x: 0, y: 0};
        this.respawn([]);
    }

    /**
     * Generate new food position
     * Ensures food doesn't spawn on snake body
     * @param {Array} snakeBody - Array of snake segment positions
     */
    respawn(snakeBody) {
        do {
            this.position = {
                x: Math.floor(Math.random() * CONFIG.TILE_COUNT),
                y: Math.floor(Math.random() * CONFIG.TILE_COUNT)
            };
        } while (snakeBody.some(segment => 
            segment.x === this.position.x && segment.y === this.position.y
        ));
    }

    /**
     * Render food on canvas
     * CUSTOMIZATION: Change food appearance (shape, color, animation)
     */
    draw() {
        ctx.fillStyle = CONFIG.COLORS.FOOD;
        ctx.fillRect(
            this.position.x * CONFIG.GRID_SIZE + 1,
            this.position.y * CONFIG.GRID_SIZE + 1,
            CONFIG.GRID_SIZE - 2,
            CONFIG.GRID_SIZE - 2
        );
    }
}

/* ============================================
   GAME CLASS
   Main game controller - manages game state and loop
   ============================================ */
class Game {
    constructor() {
        this.snake = new Snake();
        this.food = new Food();
        this.score = 0;
        this.gameOver = false;
        this.gameLoop = null;

        this.setupControls();
        this.food.respawn(this.snake.body);
    }

    /**
     * Setup keyboard controls
     * CUSTOMIZATION: Add touch controls or gamepad support
     */
    setupControls() {
        document.addEventListener('keydown', (e) => {
            if (this.gameOver) return;

            // Direction controls
            // CUSTOMIZATION: Add additional control schemes
            switch(e.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    e.preventDefault();
                    this.snake.changeDirection({x: 0, y: -1});
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    e.preventDefault();
                    this.snake.changeDirection({x: 0, y: 1});
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    e.preventDefault();
                    this.snake.changeDirection({x: -1, y: 0});
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    e.preventDefault();
                    this.snake.changeDirection({x: 1, y: 0});
                    break;
            }
        });

        // Restart button
        restartBtn.addEventListener('click', () => {
            this.restart();
        });
    }

    /**
     * Update game state
     * Called every frame - contains core game logic
     * CUSTOMIZATION: Add power-ups, obstacles, levels, etc.
     */
    update() {
        if (this.gameOver) return;

        // Move snake
        this.snake.move();

        // Check food collision
        const head = this.snake.body[0];
        if (head.x === this.food.position.x && head.y === this.food.position.y) {
            this.snake.grow();
            this.score += CONFIG.POINTS_PER_FOOD;
            scoreElement.textContent = this.score;
            this.food.respawn(this.snake.body);
            
            // CUSTOMIZATION: Add sound effects here
            // CUSTOMIZATION: Increase speed based on score
        }

        // Check game over conditions
        if (this.snake.checkWallCollision() || this.snake.checkSelfCollision()) {
            this.endGame();
        }
    }

    /**
     * Render game graphics
     * CUSTOMIZATION: Add visual effects, animations, particles
     */
    draw() {
        // Clear canvas
        ctx.fillStyle = CONFIG.COLORS.BACKGROUND;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid lines
        // CUSTOMIZATION: Remove grid or change style
        ctx.strokeStyle = CONFIG.COLORS.GRID;
        ctx.lineWidth = 1;
        for (let i = 0; i <= CONFIG.TILE_COUNT; i++) {
            // Vertical lines
            ctx.beginPath();
            ctx.moveTo(i * CONFIG.GRID_SIZE, 0);
            ctx.lineTo(i * CONFIG.GRID_SIZE, canvas.height);
            ctx.stroke();

            // Horizontal lines
            ctx.beginPath();
            ctx.moveTo(0, i * CONFIG.GRID_SIZE);
            ctx.lineTo(canvas.width, i * CONFIG.GRID_SIZE);
            ctx.stroke();
        }

        // Draw game objects
        this.food.draw();
        this.snake.draw();
    }

    /**
     * End game and show game over screen
     * CUSTOMIZATION: Add high score tracking, leaderboards
     */
    endGame() {
        this.gameOver = true;
        clearInterval(this.gameLoop);
        finalScoreElement.textContent = `Your Score: ${this.score}`;
        gameOverScreen.classList.add('show');
        
        // CUSTOMIZATION: Save high score to localStorage
        // CUSTOMIZATION: Play game over sound
    }

    /**
     * Restart game
     */
    restart() {
        this.snake.reset();
        this.food.respawn(this.snake.body);
        this.score = 0;
        this.gameOver = false;
        scoreElement.textContent = this.score;
        gameOverScreen.classList.remove('show');
        this.start();
    }

    /**
     * Start game loop
     * Uses setInterval to call update and draw at configured FPS
     */
    start() {
        this.gameLoop = setInterval(() => {
            this.update();
            this.draw();
        }, 1000 / CONFIG.FPS);
    }
}

/* ============================================
   INITIALIZE AND START GAME
   ============================================ */
const game = new Game();
game.start();