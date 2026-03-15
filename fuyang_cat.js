// 游戏状态
const gameState = {
    currentCat: null,
    mood: 100,
    hunger: 100,
    energy: 100,
    coins: 500,
    currentLocation: 'home',
    inventory: [],
    gameTime: 0,
    dailyBonus: false,
    achievements: [],
    streakDays: 1
};

// 可爱的小猫选项
const catOptions = [
    {
        id: 'orange',
        emoji: '🐱',
        name: '橘猫',
        personality: '贪吃可爱',
        description: '一只圆滚滚的橘猫，最喜欢吃格拉条！'
    },
    {
        id: 'white',
        emoji: '🐈',
        name: '白猫',
        personality: '优雅文静',
        description: '雪白的小猫，喜欢在颍州西湖边散步。'
    },
    {
        id: 'black',
        emoji: '🐈‍⬛',
        name: '黑猫',
        personality: '活泼好动',
        description: '调皮的黑猫，最爱在阜阳老街探险！'
    },
    {
        id: 'calico',
        emoji: '🐱',
        name: '三花猫',
        personality: '聪明伶俐',
        description: '三色花纹的小猫，对阜阳美食很有研究。'
    },
    {
        id: 'siamese',
        emoji: '🐱',
        name: '暹罗猫',
        personality: '高贵冷艳',
        description: '优雅的暹罗猫，喜欢八里河的美景。'
    },
    {
        id: 'garfield',
        emoji: '😺',
        name: '加菲猫',
        personality: '慵懒可爱',
        description: '圆脸的加菲猫，最爱在文峰塔下晒太阳。'
    }
];

// 阜阳地点
const locations = {
    home: {
        name: '🏠 家中',
        background: 'linear-gradient(180deg, #FFE4E1 0%, #FFF8DC 100%)',
        description: '温馨的小窝，小猫最喜欢的地方'
    },
    wenfeng: {
        name: '🗼 文峰塔',
        background: 'linear-gradient(180deg, #87CEEB 0%, #DDA0DD 100%)',
        description: '阜阳地标，历史悠久'
    },
    xihu: {
        name: '🏞️ 颍州西湖',
        background: 'linear-gradient(180deg, #87CEEB 0%, #98FB98 100%)',
        description: '美丽的湖景，适合散步'
    },
    balihe: {
        name: '🌊 八里河',
        background: 'linear-gradient(180deg, #87CEEB 0%, #20B2AA 100%)',
        description: '自然风光，空气清新'
    },
    laojie: {
        name: '🏮 阜阳老街',
        background: 'linear-gradient(180deg, #F4A460 0%, #DEB887 100%)',
        description: '古色古香，美食众多'
    },
    echeng: {
        name: '🏛️ 管仲老街',
        background: 'linear-gradient(180deg, #DDA0DD 0%, #D8BFD8 100%)',
        description: '历史文化，底蕴深厚'
    }
};

// 阜阳美食
const foods = {
    gelatiao: { name: '格拉条', price: 15, hunger: 30, mood: 15, emoji: '🍜' },
    zhengtoum: { name: '枕头馍', price: 8, hunger: 20, mood: 10, emoji: '🥯' },
    mahua: { name: '太和麻花', price: 5, hunger: 10, mood: 8, emoji: '🥨' },
    banmian: { name: '阜阳板面', price: 12, hunger: 25, mood: 12, emoji: '🍲' },
    xiangyou: { name: '阜阳香油饼', price: 6, hunger: 15, mood: 10, emoji: '🥟' },
    doufu: { name: '八里河豆腐', price: 10, hunger: 18, mood: 12, emoji: '🧈' }
};

// DOM元素
const catElement = document.getElementById('cat');
const catMessage = document.getElementById('cat-message');
const locationName = document.getElementById('location-name');
const sceneDisplay = document.getElementById('scene-display');
const messageLog = document.getElementById('message-log');
const gameMenu = document.getElementById('game-menu');

// 初始化游戏
function initGame() {
    showCatSelection();
    setupEventListeners();
    startGameLoop();
}

// 显示小猫选择界面
function showCatSelection() {
    const menuContent = document.querySelector('.menu-content');
    menuContent.innerHTML = `
        <h2>🐱 选择你的小猫</h2>
        <p>挑选一只可爱的小猫，开始你们在阜阳的冒险吧！</p>
        <div class="cat-selection">
            ${catOptions.map(cat => `
                <div class="cat-option" data-cat-id="${cat.id}">
                    <div class="cat-emoji">${cat.emoji}</div>
                    <div class="cat-name">${cat.name}</div>
                    <div class="cat-personality">${cat.personality}</div>
                </div>
            `).join('')}
        </div>
        <button id="confirm-cat-btn" style="margin-top: 20px; background: linear-gradient(135deg, #ff6b6b, #ffa500); color: white; border: none; padding: 15px 40px; font-size: 18px; border-radius: 30px; cursor: pointer;" disabled>确认选择</button>
    `;

    // 添加选择事件
    document.querySelectorAll('.cat-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.cat-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            const catId = option.dataset.catId;
            gameState.currentCat = catOptions.find(c => c.id === catId);
            document.getElementById('confirm-cat-btn').disabled = false;
        });
    });

    // 确认按钮
    document.getElementById('confirm-cat-btn').addEventListener('click', () => {
        if (gameState.currentCat) {
            startGame();
        }
    });
}

// 开始游戏
function startGame() {
    gameMenu.classList.add('hidden');
    catElement.textContent = gameState.currentCat.emoji;
    addMessage(`你选择了${gameState.currentCat.name}！${gameState.currentCat.description}`);
    addMessage('欢迎来到阜阳！开始你们的冒险吧！');
    
    // 每日签到奖励
    giveDailyBonus();
    
    updateStats();
}

// 每日签到奖励
function giveDailyBonus() {
    const dailyRewards = [50, 80, 120, 180, 250, 350, 500];
    const streak = Math.min(gameState.streakDays - 1, 6);
    const reward = dailyRewards[streak];
    
    gameState.coins += reward;
    gameState.streakDays++;
    
    addMessage(`🎁 每日签到奖励：${reward} 金币！`);
    addMessage(`📅 连续签到 ${gameState.streakDays - 1} 天，明天可获得更多奖励！`);
    
    // 连续签到额外奖励
    if (gameState.streakDays > 1) {
        const streakBonus = gameState.streakDays * 10;
        gameState.coins += streakBonus;
        addMessage(`🔥 连续签到额外奖励：${streakBonus} 金币！`);
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            switchTab(tabId);
        });
    });

    // 照顾按钮
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            performCareAction(action);
        });
    });

    // 食物选择
    document.querySelectorAll('.food-item').forEach(item => {
        item.addEventListener('click', () => {
            const foodId = item.dataset.food;
            feedCat(foodId);
        });
    });

    // 地点选择
    document.querySelectorAll('.location-item').forEach(item => {
        item.addEventListener('click', () => {
            const locationId = item.dataset.location;
            changeLocation(locationId);
        });
    });

    // 商店物品
    document.querySelectorAll('.shop-item').forEach(item => {
        item.addEventListener('click', () => {
            const itemId = item.dataset.item;
            buyItem(itemId);
        });
    });

    // 点击小猫
    catElement.addEventListener('click', () => {
        showCatReaction();
        // 点击获得金币
        const clickBonus = Math.floor(Math.random() * 3) + 1;
        gameState.coins += clickBonus;
        updateStats();
        
        // 随机显示金币提示
        if (Math.random() < 0.3) {
            showCatMessage(`+${clickBonus}金币! 💰`);
        }
    });
}

// 切换标签
function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(`${tabId}-tab`).classList.add('active');
}

// 执行照顾动作
function performCareAction(action) {
    switch(action) {
        case 'feed':
            addMessage('请点击"美食"标签选择食物喂食');
            switchTab('food');
            break;
        case 'pet':
            gameState.mood = Math.min(100, gameState.mood + 15);
            gameState.energy = Math.max(0, gameState.energy - 5);
            showCatMessage('喵~ ❤️');
            addMessage(`你抚摸了${gameState.currentCat.name}，它看起来很享受！`);
            break;
        case 'sleep':
            gameState.energy = Math.min(100, gameState.energy + 30);
            gameState.hunger = Math.max(0, gameState.hunger - 10);
            showCatMessage('呼噜呼噜... 😴');
            addMessage(`${gameState.currentCat.name}睡了一觉，精力恢复了！`);
            break;
        case 'clean':
            gameState.mood = Math.min(100, gameState.mood + 10);
            gameState.energy = Math.max(0, gameState.energy - 5);
            showCatMessage('干净多了！ ✨');
            addMessage(`你给${gameState.currentCat.name}洗了个澡，它现在香喷喷的！`);
            break;
    }
    updateStats();
}

// 喂食
function feedCat(foodId) {
    const food = foods[foodId];
    if (gameState.coins >= food.price) {
        gameState.coins -= food.price;
        gameState.hunger = Math.min(100, gameState.hunger + food.hunger);
        gameState.mood = Math.min(100, gameState.mood + food.mood);
        showCatMessage(`好吃！${food.emoji}`);
        addMessage(`你喂${gameState.currentCat.name}吃了${food.name}，它吃得很开心！`);
        updateStats();
    } else {
        addMessage('金币不足，无法购买这个食物！');
    }
}

// 改变地点
function changeLocation(locationId) {
    const location = locations[locationId];
    gameState.currentLocation = locationId;
    
    // 更新场景
    locationName.textContent = location.name;
    sceneDisplay.style.background = location.background;
    
    // 消耗精力
    gameState.energy = Math.max(0, gameState.energy - 10);
    gameState.mood = Math.min(100, gameState.mood + 5);
    
    showCatMessage(location.description);
    addMessage(`你们来到了${location.name}，${location.description}`);
    
    // 特殊地点奖励（大幅增加金币）
    const locationBonus = {
        'laojie': 20,
        'wenfeng': 15,
        'xihu': 15,
        'balihe': 25,
        'echeng': 20
    };
    
    if (locationBonus[locationId]) {
        const bonus = locationBonus[locationId];
        gameState.coins += bonus;
        addMessage(`🎉 在${location.name}发现了 ${bonus} 个金币！💰`);
    }
    
    updateStats();
}

// 购买物品
function buyItem(itemId) {
    const items = {
        toy: { name: '毛线球', price: 20, mood: 20 },
        collar: { name: '蝴蝶结项圈', price: 30, mood: 25 },
        bed: { name: '舒适猫窝', price: 50, energy: 30 },
        treats: { name: '小鱼干', price: 10, hunger: 15 }
    };
    
    const item = items[itemId];
    if (gameState.coins >= item.price) {
        gameState.coins -= item.price;
        gameState.inventory.push(itemId);
        
        if (item.mood) gameState.mood = Math.min(100, gameState.mood + item.mood);
        if (item.hunger) gameState.hunger = Math.min(100, gameState.hunger + item.hunger);
        if (item.energy) gameState.energy = Math.min(100, gameState.energy + item.energy);
        
        showCatMessage(`喜欢${item.name}！🎁`);
        addMessage(`你购买了${item.name}，${gameState.currentCat.name}很喜欢！`);
        
        // 检查收藏家成就
        checkAchievements();
        updateStats();
    } else {
        addMessage('金币不足，无法购买这个物品！');
    }
}

// 显示小猫反应
function showCatReaction() {
    const reactions = [
        '喵~ 🐱',
        '喵喵！❤️',
        '呼噜呼噜... 😊',
        '喵？🤔',
        '喵呜~ 🎵'
    ];
    const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];
    showCatMessage(randomReaction);
    
    // 增加心情
    gameState.mood = Math.min(100, gameState.mood + 5);
    updateStats();
}

// 显示小猫消息
function showCatMessage(message) {
    catMessage.textContent = message;
    catMessage.classList.add('show');
    setTimeout(() => {
        catMessage.classList.remove('show');
    }, 2000);
}

// 添加消息到日志
function addMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = text;
    messageLog.appendChild(messageDiv);
    messageLog.scrollTop = messageLog.scrollHeight;
}

// 更新状态显示
function updateStats() {
    document.getElementById('mood').textContent = Math.floor(gameState.mood);
    document.getElementById('hunger').textContent = Math.floor(gameState.hunger);
    document.getElementById('energy').textContent = Math.floor(gameState.energy);
    document.getElementById('coins').textContent = gameState.coins;
    
    // 更新成就数量
    const completedAchievements = Object.values(achievements).filter(a => a.completed).length;
    document.getElementById('achievement-count').textContent = completedAchievements;
}

// 游戏循环
function startGameLoop() {
    setInterval(() => {
        // 随时间消耗属性
        gameState.hunger = Math.max(0, gameState.hunger - 0.5);
        gameState.energy = Math.max(0, gameState.energy - 0.3);
        gameState.mood = Math.max(0, gameState.mood - 0.2);
        
        // 随机获得金币（增加概率和数量）
        if (Math.random() < 0.3) {
            const bonus = Math.floor(Math.random() * 5) + 1;
            gameState.coins += bonus;
            if (Math.random() < 0.1) {
                addMessage(`🎉 小猫发现了 ${bonus} 个金币！`);
            }
        }
        
        updateStats();
        
        // 检查状态并给出提示
        if (gameState.hunger < 30) {
            showCatMessage('饿了... 🍽️');
        } else if (gameState.energy < 30) {
            showCatMessage('累了... 😴');
        } else if (gameState.mood < 30) {
            showCatMessage('不开心... 😿');
        }
        
        gameState.gameTime++;
    }, 3000);
}

// 成就系统
const achievements = {
    firstFeed: { name: '初次喂食', desc: '第一次喂食小猫', reward: 20, completed: false },
    traveler: { name: '旅行者', desc: '访问所有阜阳景点', reward: 100, completed: false },
    foodie: { name: '美食家', desc: '品尝所有阜阳美食', reward: 80, completed: false },
    rich: { name: '小富翁', desc: '拥有500金币', reward: 50, completed: false },
    happyCat: { name: '快乐猫咪', desc: '保持心情100持续1分钟', reward: 60, completed: false },
    collector: { name: '收藏家', desc: '购买所有商店物品', reward: 150, completed: false }
};

// 检查成就
function checkAchievements() {
    // 检查美食家成就
    const foodsEaten = Object.keys(foods).filter(foodId => gameState.inventory.includes(`ate_${foodId}`)).length;
    if (foodsEaten >= Object.keys(foods).length && !achievements.foodie.completed) {
        unlockAchievement('foodie');
    }
    
    // 检查小富翁成就
    if (gameState.coins >= 500 && !achievements.rich.completed) {
        unlockAchievement('rich');
    }
    
    // 检查收藏家成就
    const itemsBought = gameState.inventory.filter(item => ['toy', 'collar', 'bed', 'treats'].includes(item)).length;
    if (itemsBought >= 4 && !achievements.collector.completed) {
        unlockAchievement('collector');
    }
}

// 解锁成就
function unlockAchievement(achievementId) {
    const achievement = achievements[achievementId];
    if (achievement && !achievement.completed) {
        achievement.completed = true;
        gameState.coins += achievement.reward;
        
        // 显示成就解锁动画
        showAchievementAnimation(achievement);
        
        addMessage(`🏆 解锁成就：${achievement.name}！奖励 ${achievement.reward} 金币！`);
        updateStats();
    }
}

// 显示成就解锁动画
function showAchievementAnimation(achievement) {
    const animDiv = document.createElement('div');
    animDiv.className = 'achievement-unlock';
    animDiv.innerHTML = `🏆 ${achievement.name}<br><small>${achievement.desc}</small><br>+${achievement.reward}金币`;
    document.body.appendChild(animDiv);
    
    setTimeout(() => {
        animDiv.remove();
    }, 3000);
}

// 显示金币动画
function showCoinAnimation(amount, x, y) {
    const coinDiv = document.createElement('div');
    coinDiv.className = 'coin-animation';
    coinDiv.textContent = `+${amount}💰`;
    coinDiv.style.left = x + 'px';
    coinDiv.style.top = y + 'px';
    document.body.appendChild(coinDiv);
    
    setTimeout(() => {
        coinDiv.remove();
    }, 2000);
}

// 修改喂食函数，记录吃过的食物
const originalFeedCat = feedCat;
feedCat = function(foodId) {
    const food = foods[foodId];
    if (gameState.coins >= food.price) {
        gameState.coins -= food.price;
        gameState.hunger = Math.min(100, gameState.hunger + food.hunger);
        gameState.mood = Math.min(100, gameState.mood + food.mood);
        
        // 记录吃过的食物
        if (!gameState.inventory.includes(`ate_${foodId}`)) {
            gameState.inventory.push(`ate_${foodId}`);
        }
        
        // 检查初次喂食成就
        if (!achievements.firstFeed.completed) {
            unlockAchievement('firstFeed');
        }
        
        showCatMessage(`好吃！${food.emoji}`);
        addMessage(`你喂${gameState.currentCat.name}吃了${food.name}，它吃得很开心！`);
        
        // 检查成就
        checkAchievements();
        updateStats();
    } else {
        addMessage('金币不足，无法购买这个食物！');
    }
};

// 修改改变地点函数，记录访问过的地点
const originalChangeLocation = changeLocation;
changeLocation = function(locationId) {
    const location = locations[locationId];
    gameState.currentLocation = locationId;
    
    // 更新场景
    locationName.textContent = location.name;
    sceneDisplay.style.background = location.background;
    
    // 消耗精力
    gameState.energy = Math.max(0, gameState.energy - 10);
    gameState.mood = Math.min(100, gameState.mood + 5);
    
    showCatMessage(location.description);
    addMessage(`你们来到了${location.name}，${location.description}`);
    
    // 记录访问过的地点
    if (!gameState.inventory.includes(`visited_${locationId}`)) {
        gameState.inventory.push(`visited_${locationId}`);
    }
    
    // 检查旅行者成就
    const visitedCount = Object.keys(locations).filter(loc => gameState.inventory.includes(`visited_${loc}`)).length;
    if (visitedCount >= Object.keys(locations).length && !achievements.traveler.completed) {
        unlockAchievement('traveler');
    }
    
    // 特殊地点奖励（大幅增加金币）
    const locationBonus = {
        'laojie': 20,
        'wenfeng': 15,
        'xihu': 15,
        'balihe': 25,
        'echeng': 20
    };
    
    if (locationBonus[locationId]) {
        const bonus = locationBonus[locationId];
        gameState.coins += bonus;
        addMessage(`🎉 在${location.name}发现了 ${bonus} 个金币！💰`);
    }
    
    checkAchievements();
    updateStats();
};

// 启动游戏
initGame();
