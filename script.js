// 游戏状态
const gameState = {
    isPlaying: false,
    score: 0,
    lives: 3,
    level: 1,
    gameSpeed: 1,
    mouse: {
        x: 400,
        y: 300,
        width: 40,
        height: 40,
        speed: 7,
        isInvincible: false,
        invincibleTime: 0
    },
    cats: [],
    cheeses: [],
    powerUps: [],
    obstacles: []
};

// 游戏常量
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;

// 获取DOM元素
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');
const levelElement = document.getElementById('level');
const finalScoreElement = document.getElementById('final-score');
const levelScoreElement = document.getElementById('level-score');

// 菜单元素
const gameMenu = document.getElementById('game-menu');
const helpMenu = document.getElementById('help-menu');
const gameOverMenu = document.getElementById('game-over-menu');
const levelCompleteMenu = document.getElementById('level-complete-menu');

// 按钮元素
const startButton = document.getElementById('start-button');
const helpButton = document.getElementById('help-button');
const backButton = document.getElementById('back-button');
const restartButton = document.getElementById('restart-button');
const menuButton = document.getElementById('menu-button');
const nextLevelButton = document.getElementById('next-level-button');
const menuButton2 = document.getElementById('menu-button-2');

// 键盘控制
const keys = {
    up: false,
    down: false,
    left: false,
    right: false
};

// 事件监听器
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') keys.up = true;
    if (e.key === 'ArrowDown') keys.down = true;
    if (e.key === 'ArrowLeft') keys.left = true;
    if (e.key === 'ArrowRight') keys.right = true;
});

window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowUp') keys.up = false;
    if (e.key === 'ArrowDown') keys.down = false;
    if (e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'ArrowRight') keys.right = false;
});

// 按钮事件
startButton.addEventListener('click', startGame);
helpButton.addEventListener('click', () => {
    gameMenu.classList.add('hidden');
    helpMenu.classList.remove('hidden');
});
backButton.addEventListener('click', () => {
    helpMenu.classList.add('hidden');
    gameMenu.classList.remove('hidden');
});
restartButton.addEventListener('click', restartGame);
menuButton.addEventListener('click', () => {
    gameOverMenu.classList.add('hidden');
    gameMenu.classList.remove('hidden');
});
nextLevelButton.addEventListener('click', nextLevel);
menuButton2.addEventListener('click', () => {
    levelCompleteMenu.classList.add('hidden');
    gameMenu.classList.remove('hidden');
});

// 开始游戏
function startGame() {
    gameMenu.classList.add('hidden');
    resetGame();
    gameState.isPlaying = true;
    gameLoop();
}

// 重置游戏
function resetGame() {
    gameState.score = 0;
    gameState.lives = 3;
    gameState.level = 1;
    gameState.gameSpeed = 1;
    updateScoreBoard();
    setupLevel();
}

// 重新开始游戏
function restartGame() {
    gameOverMenu.classList.add('hidden');
    resetGame();
    gameState.isPlaying = true;
    gameLoop();
}

// 下一关
function nextLevel() {
    levelCompleteMenu.classList.add('hidden');
    gameState.level++;
    gameState.gameSpeed += 0.2;
    updateScoreBoard();
    setupLevel();
    gameState.isPlaying = true;
    gameLoop();
}

// 设置关卡
function setupLevel() {
    // 重置游戏元素
    gameState.cats = [];
    gameState.cheeses = [];
    gameState.powerUps = [];
    gameState.obstacles = [];
    
    // 重置老鼠位置
    gameState.mouse.x = 100;
    gameState.mouse.y = 100;
    gameState.mouse.isInvincible = false;
    gameState.mouse.invincibleTime = 0;
    
    // 根据关卡设置猫的数量
    const catCount = Math.min(3, gameState.level);
    for (let i = 0; i < catCount; i++) {
        gameState.cats.push({
            x: Math.random() * (CANVAS_WIDTH - 50),
            y: Math.random() * (CANVAS_HEIGHT - 50),
            width: 50,
            height: 50,
            speed: 1.5 + gameState.level * 0.3
        });
    }
    
    // 添加奶酪
    for (let i = 0; i < 10 + gameState.level * 2; i++) {
        gameState.cheeses.push({
            x: Math.random() * (CANVAS_WIDTH - 30),
            y: Math.random() * (CANVAS_HEIGHT - 30),
            width: 30,
            height: 30,
            collected: false
        });
    }
    
    // 添加道具
    for (let i = 0; i < 3; i++) {
        gameState.powerUps.push({
            x: Math.random() * (CANVAS_WIDTH - 30),
            y: Math.random() * (CANVAS_HEIGHT - 30),
            width: 30,
            height: 30,
            type: Math.random() > 0.5 ? 'invincible' : 'speed',
            active: true
        });
    }
    
    // 添加障碍物
    for (let i = 0; i < 5 + gameState.level; i++) {
        gameState.obstacles.push({
            x: Math.random() * (CANVAS_WIDTH - 60),
            y: Math.random() * (CANVAS_HEIGHT - 60),
            width: 60,
            height: 60
        });
    }
}

// 更新分数板
function updateScoreBoard() {
    scoreElement.textContent = gameState.score;
    livesElement.textContent = gameState.lives;
    levelElement.textContent = gameState.level;
}

// 游戏主循环
function gameLoop() {
    if (!gameState.isPlaying) return;
    
    // 清空画布
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // 绘制背景
    drawBackground();
    
    // 绘制障碍物
    drawObstacles();
    
    // 绘制奶酪
    drawCheeses();
    
    // 绘制道具
    drawPowerUps();
    
    // 更新老鼠
    updateMouse();
    
    // 绘制老鼠
    drawMouse();
    
    // 更新猫
    updateCats();
    
    // 绘制猫
    drawCats();
    
    // 检查碰撞
    checkCollisions();
    
    // 检查游戏结束
    checkGameOver();
    
    // 检查关卡完成
    checkLevelComplete();
    
    // 继续游戏循环
    requestAnimationFrame(gameLoop);
}

// 绘制背景
function drawBackground() {
    ctx.fillStyle = '#e6f7ff';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // 绘制网格
    ctx.strokeStyle = '#b3e0ff';
    ctx.lineWidth = 1;
    for (let x = 0; x <= CANVAS_WIDTH; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
    }
    for (let y = 0; y <= CANVAS_HEIGHT; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
    }
}

// 绘制障碍物
function drawObstacles() {
    gameState.obstacles.forEach(obstacle => {
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 2;
        ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
}

// 绘制奶酪
function drawCheeses() {
    gameState.cheeses.forEach(cheese => {
        if (!cheese.collected) {
            ctx.fillStyle = '#ffcc00';
            ctx.beginPath();
            ctx.arc(cheese.x + 15, cheese.y + 15, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#cc9900';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // 奶酪洞
            ctx.fillStyle = '#cc9900';
            ctx.beginPath();
            ctx.arc(cheese.x + 10, cheese.y + 10, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cheese.x + 20, cheese.y + 15, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cheese.x + 15, cheese.y + 20, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    });
}

// 绘制道具
function drawPowerUps() {
    gameState.powerUps.forEach(powerUp => {
        if (powerUp.active) {
            if (powerUp.type === 'invincible') {
                ctx.fillStyle = '#ff6666';
            } else {
                ctx.fillStyle = '#66ff66';
            }
            ctx.beginPath();
            ctx.arc(powerUp.x + 15, powerUp.y + 15, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.fillStyle = 'white';
            ctx.font = '16px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(powerUp.type === 'invincible' ? 'I' : 'S', powerUp.x + 15, powerUp.y + 15);
        }
    });
}

// 更新老鼠
function updateMouse() {
    // 移动老鼠
    if (keys.up) gameState.mouse.y -= gameState.mouse.speed;
    if (keys.down) gameState.mouse.y += gameState.mouse.speed;
    if (keys.left) gameState.mouse.x -= gameState.mouse.speed;
    if (keys.right) gameState.mouse.x += gameState.mouse.speed;
    
    // 边界检查
    if (gameState.mouse.x < 0) gameState.mouse.x = 0;
    if (gameState.mouse.x > CANVAS_WIDTH - gameState.mouse.width) gameState.mouse.x = CANVAS_WIDTH - gameState.mouse.width;
    if (gameState.mouse.y < 0) gameState.mouse.y = 0;
    if (gameState.mouse.y > CANVAS_HEIGHT - gameState.mouse.height) gameState.mouse.y = CANVAS_HEIGHT - gameState.mouse.height;
    
    // 障碍物碰撞
    gameState.obstacles.forEach(obstacle => {
        if (collision(gameState.mouse, obstacle)) {
            // 简单的碰撞响应
            if (keys.up) gameState.mouse.y = obstacle.y + obstacle.height;
            if (keys.down) gameState.mouse.y = obstacle.y - gameState.mouse.height;
            if (keys.left) gameState.mouse.x = obstacle.x + obstacle.width;
            if (keys.right) gameState.mouse.x = obstacle.x - gameState.mouse.width;
        }
    });
    
    // 处理无敌状态
    if (gameState.mouse.isInvincible) {
        gameState.mouse.invincibleTime--;
        if (gameState.mouse.invincibleTime <= 0) {
            gameState.mouse.isInvincible = false;
        }
    }
}

// 绘制老鼠
function drawMouse() {
    if (gameState.mouse.isInvincible && Math.floor(Date.now() / 100) % 2 === 0) {
        return; // 无敌状态下闪烁
    }
    
    // 老鼠身体
    ctx.fillStyle = '#808080';
    ctx.fillRect(gameState.mouse.x, gameState.mouse.y, gameState.mouse.width, gameState.mouse.height);
    
    // 老鼠耳朵
    ctx.fillStyle = '#808080';
    ctx.beginPath();
    ctx.moveTo(gameState.mouse.x + 10, gameState.mouse.y);
    ctx.lineTo(gameState.mouse.x + 5, gameState.mouse.y - 10);
    ctx.lineTo(gameState.mouse.x + 15, gameState.mouse.y - 10);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(gameState.mouse.x + 30, gameState.mouse.y);
    ctx.lineTo(gameState.mouse.x + 25, gameState.mouse.y - 10);
    ctx.lineTo(gameState.mouse.x + 35, gameState.mouse.y - 10);
    ctx.closePath();
    ctx.fill();
    
    // 老鼠眼睛
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(gameState.mouse.x + 15, gameState.mouse.y + 15, 5, 0, Math.PI * 2);
    ctx.arc(gameState.mouse.x + 25, gameState.mouse.y + 15, 5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(gameState.mouse.x + 15, gameState.mouse.y + 15, 2, 0, Math.PI * 2);
    ctx.arc(gameState.mouse.x + 25, gameState.mouse.y + 15, 2, 0, Math.PI * 2);
    ctx.fill();
    
    // 老鼠尾巴
    ctx.strokeStyle = '#808080';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(gameState.mouse.x, gameState.mouse.y + 20);
    ctx.quadraticCurveTo(gameState.mouse.x - 15, gameState.mouse.y + 10, gameState.mouse.x - 10, gameState.mouse.y + 30);
    ctx.stroke();
}

// 更新猫
function updateCats() {
    gameState.cats.forEach(cat => {
        // 简单的AI：向老鼠移动
        if (cat.x < gameState.mouse.x) cat.x += cat.speed * gameState.gameSpeed;
        if (cat.x > gameState.mouse.x) cat.x -= cat.speed * gameState.gameSpeed;
        if (cat.y < gameState.mouse.y) cat.y += cat.speed * gameState.gameSpeed;
        if (cat.y > gameState.mouse.y) cat.y -= cat.speed * gameState.gameSpeed;
        
        // 边界检查
        if (cat.x < 0) cat.x = 0;
        if (cat.x > CANVAS_WIDTH - cat.width) cat.x = CANVAS_WIDTH - cat.width;
        if (cat.y < 0) cat.y = 0;
        if (cat.y > CANVAS_HEIGHT - cat.height) cat.y = CANVAS_HEIGHT - cat.height;
        
        // 障碍物碰撞
        gameState.obstacles.forEach(obstacle => {
            if (collision(cat, obstacle)) {
                // 简单的碰撞响应
                const dx = cat.x - obstacle.x - obstacle.width / 2;
                const dy = cat.y - obstacle.y - obstacle.height / 2;
                if (Math.abs(dx) > Math.abs(dy)) {
                    if (dx > 0) cat.x = obstacle.x + obstacle.width;
                    else cat.x = obstacle.x - cat.width;
                } else {
                    if (dy > 0) cat.y = obstacle.y + obstacle.height;
                    else cat.y = obstacle.y - cat.height;
                }
            }
        });
    });
}

// 绘制猫
function drawCats() {
    gameState.cats.forEach(cat => {
        // 猫身体
        ctx.fillStyle = '#ff6666';
        ctx.fillRect(cat.x, cat.y, cat.width, cat.height);
        
        // 猫耳朵
        ctx.fillStyle = '#ff6666';
        ctx.beginPath();
        ctx.moveTo(cat.x + 12, cat.y);
        ctx.lineTo(cat.x + 8, cat.y - 12);
        ctx.lineTo(cat.x + 16, cat.y - 12);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(cat.x + 38, cat.y);
        ctx.lineTo(cat.x + 34, cat.y - 12);
        ctx.lineTo(cat.x + 42, cat.y - 12);
        ctx.closePath();
        ctx.fill();
        
        // 猫眼睛
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(cat.x + 18, cat.y + 15, 6, 0, Math.PI * 2);
        ctx.arc(cat.x + 32, cat.y + 15, 6, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(cat.x + 18, cat.y + 15, 3, 0, Math.PI * 2);
        ctx.arc(cat.x + 32, cat.y + 15, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // 猫鼻子
        ctx.fillStyle = 'pink';
        ctx.beginPath();
        ctx.arc(cat.x + 25, cat.y + 22, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // 猫胡须
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cat.x + 25, cat.y + 25);
        ctx.lineTo(cat.x + 10, cat.y + 22);
        ctx.moveTo(cat.x + 25, cat.y + 25);
        ctx.lineTo(cat.x + 10, cat.y + 25);
        ctx.moveTo(cat.x + 25, cat.y + 25);
        ctx.lineTo(cat.x + 10, cat.y + 28);
        ctx.moveTo(cat.x + 25, cat.y + 25);
        ctx.lineTo(cat.x + 40, cat.y + 22);
        ctx.moveTo(cat.x + 25, cat.y + 25);
        ctx.lineTo(cat.x + 40, cat.y + 25);
        ctx.moveTo(cat.x + 25, cat.y + 25);
        ctx.lineTo(cat.x + 40, cat.y + 28);
        ctx.stroke();
        
        // 猫尾巴
        ctx.strokeStyle = '#ff6666';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cat.x + 45, cat.y + 25);
        ctx.quadraticCurveTo(cat.x + 55, cat.y + 15, cat.x + 60, cat.y + 25);
        ctx.stroke();
    });
}

// 检查碰撞
function checkCollisions() {
    // 检查老鼠与奶酪的碰撞
    gameState.cheeses.forEach(cheese => {
        if (!cheese.collected && collision(gameState.mouse, cheese)) {
            cheese.collected = true;
            gameState.score += 10;
            updateScoreBoard();
        }
    });
    
    // 检查老鼠与道具的碰撞
    gameState.powerUps.forEach(powerUp => {
        if (powerUp.active && collision(gameState.mouse, powerUp)) {
            powerUp.active = false;
            if (powerUp.type === 'invincible') {
                gameState.mouse.isInvincible = true;
                gameState.mouse.invincibleTime = 600;
            } else {
                // 暂时增加速度
                const originalSpeed = gameState.mouse.speed;
                gameState.mouse.speed = 8;
                setTimeout(() => {
                    gameState.mouse.speed = originalSpeed;
                }, 5000);
            }
        }
    });
    
    // 检查老鼠与猫的碰撞
    gameState.cats.forEach(cat => {
        if (collision(gameState.mouse, cat) && !gameState.mouse.isInvincible) {
            gameState.lives--;
            updateScoreBoard();
            // 重置老鼠位置
            gameState.mouse.x = 100;
            gameState.mouse.y = 100;
        }
    });
}

// 碰撞检测函数
function collision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// 检查游戏结束
function checkGameOver() {
    if (gameState.lives <= 0) {
        gameState.isPlaying = false;
        finalScoreElement.textContent = gameState.score;
        gameOverMenu.classList.remove('hidden');
    }
}

// 检查关卡完成
function checkLevelComplete() {
    const remainingCheese = gameState.cheeses.filter(cheese => !cheese.collected).length;
    if (remainingCheese === 0) {
        gameState.isPlaying = false;
        levelScoreElement.textContent = gameState.score;
        levelCompleteMenu.classList.remove('hidden');
    }
}

// 初始化游戏
function init() {
    // 设置画布大小
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    
    // 绘制初始背景
    drawBackground();
}

// 启动游戏
init();