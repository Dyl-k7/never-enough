// Grid and starting settings
let gridWidth = 20, gridHeight = 20;
let cellSize = 24;
let boardX = 40, boardY = 110;
let segments = [];
let startingSegments = 3;
let direction = 'right';
let nextDirection = 'right';
let gameState = 'start';
let score = 0, highScore = 0;
let speed = 5, lastMove = 0;

// Social media rewards
let rewards = [];
let rewardTypes = ['like', 'follower', 'notification'];
let likesCollected = 0, followersCollected = 0, notificationsCollected = 0;
let totalCollected = 0, addiction = 0;

// Real life obstacles
let obstacles = [];
let warningMessages = [
  'LOW BATTERY', 'MISSED CALL', 'FAMILY TIME',
  'STUDY TIME', 'SLEEP', 'MEET FRIENDS',
  'WORK', 'REAL LIFE', 'UNREAD TEXT'
];

function setup() {
  createCanvas(560, 680);
  frameRate(60);
  textFont('Arial');
  textAlign(CENTER, CENTER);
  // Load the saved high score
  highScore = Number(getItem('neverEnoughFinalHighScore')) || 0;
}

function draw() {
  background('#101014');
  if (gameState === 'start') {
    showStartScreen();
  } else if (gameState === 'playing') {
    // Control the speed of the snake
    if (millis() - lastMove >= 1000 / speed) {
      updateSegments();
      checkForCollision();
      if (gameState === 'playing') checkForRewards();
      lastMove = millis();
    }
    if (gameState === 'playing') {
      showGame();
    } else {
      showGameOver();
    }
  } else if (gameState === 'over') {
    showGameOver();
  }
}

// Start screen
function showStartScreen() {
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  drawLabel('NEVER ENOUGH', 280, 110, '#91DB43', 46);
  textStyle(NORMAL);
  drawLabel('Keep consuming. Keep growing.', 280, 155, '#BBBBBB', 17);
  fill('#91DB43');
  for (let i = 0; i < 8; i++) {
    rect(185 + i * 24, 210, 21, 21);
  }
  drawLabel('Collect as much as you can.', 280, 295, '#FFFFFF', 22);
  text('Avoid the consequences.', 280, 330);
  drawButton('START GAME', 400);
  textStyle(NORMAL);
  drawLabel('WASD / Arrow keys to move', 280, 495, '#CCCCCC', 16);
  textSize(18);
  text('High score: ' + highScore, 280, 540);
  drawLabel('How much is enough?', 280, 630, '#AAAAAA', 16);
}

// Reset the game
function startGame() {
  segments = [];
  rewards = [];
  obstacles = [];
  nextDirection = 'right';
  score = addiction = totalCollected = 0;
  likesCollected = followersCollected = notificationsCollected = 0;
  speed = 5;
  direction = 'right';
  for (let x = 3; x < 3 + startingSegments; x++) {
    segments.unshift(createVector(x, 10));
  }
  // Start with eight rewards to give players more choice
  for (let i = 0; i < 3; i++) {
    addReward('like');
    addReward('follower');
  }
  addReward('notification');
  addReward('notification');
  lastMove = millis();
  gameState = 'playing';
}

// Draw the main game
function showGame() {
  showStatistics();
  showGrid();
  showObstacles();
  showRewards();
  showSegments();
  showAddictionMeter();
}

// Draw the square grid
function showGrid() {
  noStroke();
  fill('#131318');
  rect(boardX, boardY, 480, 480);
  stroke('#292930');
  strokeWeight(1);
  for (let x = 0; x <= gridWidth; x++) {
    let position = boardX + x * cellSize;
    line(position, boardY, position, boardY + 480);
  }
  for (let y = 0; y <= gridHeight; y++) {
    let position = boardY + y * cellSize;
    line(boardX, position, boardX + 480, position);
  }
}

// Draw the snake using squares
function showSegments() {
  noStroke();
  for (let i = 0; i < segments.length; i++) {
    let segment = segments[i];
    // Use a lighter green for the head
    if (i === 0) {
      fill('#C1FF70');
    } else {
      fill('#91DB43');
    }
    let x = boardX + segment.x * cellSize;
    let y = boardY + segment.y * cellSize;
    rect(x + 1, y + 1, cellSize - 2, cellSize - 2);
  }
}

// Move the snake one square at a time
function updateSegments() {
  direction = nextDirection;
  let head = segments[0].copy();
  if (direction === 'right') head.x++;
  if (direction === 'left') head.x--;
  if (direction === 'up') head.y--;
  if (direction === 'down') head.y++;
  segments.unshift(head);
  // Keep the tail when collecting a reward
  let collected = false;
  for (let reward of rewards) {
    if (head.x === reward.x && head.y === reward.y) collected = true;
  }
  if (!collected) segments.pop();
}

// Find an empty square for a reward
function addReward(type) {
  for (let i = 0; i < 1000; i++) {
    let x = floor(random(gridWidth));
    let y = floor(random(gridHeight));
    if (!positionTaken(x, y)) {
      rewards.push({ type: type, x: x, y: y });
      return;
    }
  }
}

// Check if a square is occupied
function positionTaken(x, y) {
  for (let segment of segments) {
    if (segment.x === x && segment.y === y) return true;
  }
  for (let reward of rewards) {
    if (reward.x === x && reward.y === y) return true;
  }
  for (let obstacle of obstacles) {
    if (insideObstacle(x, y, obstacle)) return true;
  }
  return false;
}

function showRewards() {
  for (let reward of rewards) {
    let x = boardX + reward.x * cellSize + cellSize / 2;
    let y = boardY + reward.y * cellSize + cellSize / 2;
    drawRewardIcon(reward.type, x, y);
  }
}

// Draw the social media icons using shapes
function drawRewardIcon(type, x, y) {
  noStroke();
  if (type === 'like') {
    fill('#FF7085');
    circle(x - 4, y - 3, 10);
    circle(x + 4, y - 3, 10);
    triangle(x - 9, y - 1, x + 9, y - 1, x, y + 10);
  }
  if (type === 'follower') {
    fill('#62A9FF');
    circle(x, y - 5, 9);
    rect(x - 8, y + 1, 16, 9, 3);
  }
  if (type === 'notification') {
    fill('#FFC34D');
    circle(x, y - 3, 12);
    rect(x - 6, y - 3, 12, 9);
    rect(x - 9, y + 5, 18, 3);
    circle(x, y + 10, 4);
  }
}

// Collect rewards and increase difficulty
function checkForRewards() {
  let head = segments[0];
  for (let i = 0; i < rewards.length; i++) {
    let reward = rewards[i];
    if (head.x === reward.x && head.y === reward.y) {
      if (reward.type === 'like') {
        score += 10;
        likesCollected++;
      } else if (reward.type === 'follower') {
        score += 25;
        followersCollected++;
      } else {
        score += 50;
        notificationsCollected++;
      }
      totalCollected++;
      addiction = min(totalCollected * 3, 100);
      // Replace the collected item with a random reward
      rewards.splice(i, 1);
      addReward(random(rewardTypes));
      // Increase speed every five rewards
      speed = min(5 + floor(totalCollected / 5), 12);
      // Gradually introduce more obstacles
      if (obstacles.length < obstacleTarget()) addObstacle();
      break;
    }
  }
}

// Introduce obstacles at different addiction levels
function obstacleTarget() {
  let levels = [15, 30, 36, 45, 51, 60, 63, 69, 75, 81, 87, 90, 93, 96, 100];
  let target = 0;
  for (let level of levels) {
    if (addiction >= level) target++;
  }
  return target;
}

// Check if a position is inside an obstacle
function insideObstacle(x, y, obstacle) {
  return x >= obstacle.x && x < obstacle.x + 3 &&
    y >= obstacle.y && y < obstacle.y + 2;
}

// Place obstacles in random empty spaces
function addObstacle() {
  if (obstacles.length >= 15) return;
  for (let i = 0; i < 500; i++) {
    let x = floor(random(gridWidth - 2));
    let y = floor(random(gridHeight - 1));
    let available = true;
    // Check that all six squares are empty
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 2; b++) {
        if (positionTaken(x + a, y + b)) {
          available = false;
        }
      }
    }
    // Leave space between obstacles
    for (let obstacle of obstacles) {
      if (x < obstacle.x + 4 && x + 3 > obstacle.x - 1 &&
          y < obstacle.y + 3 && y + 2 > obstacle.y - 1) {
        available = false;
      }
    }
    // Keep obstacles away from the snake's head
    let head = segments[0];
    if (dist(x + 1, y + 0.5, head.x, head.y) < 4) {
      available = false;
    }
    if (available) {
      obstacles.push({
        x: x,
        y: y,
        message: random(warningMessages)
      });
      return;
    }
  }
}

// Draw obstacles
function showObstacles() {
  for (let obstacle of obstacles) {
    let x = boardX + obstacle.x * cellSize;
    let y = boardY + obstacle.y * cellSize;
    fill('#391E23');
    stroke('#B94646');
    strokeWeight(2);
    rect(x, y, cellSize * 3, cellSize * 2);
    // Warning triangle
    noStroke();
    fill('#FF7777');
    triangle(x + 36, y + 5, x + 27, y + 21, x + 45, y + 21);
    fill('#391E23');
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(12);
    text('!', x + 36, y + 16);
    drawLabel(obstacle.message, x + 36, y + 34, '#FFFFFF', 10);
    textStyle(NORMAL);
  }
}

// Check walls, body and obstacles
function checkForCollision() {
  let head = segments[0];
  if (head.x < 0 || head.x >= gridWidth ||
      head.y < 0 || head.y >= gridHeight || selfColliding()) {
    gameOver();
    return;
  }
  for (let obstacle of obstacles) {
    if (insideObstacle(head.x, head.y, obstacle)) {
      gameOver();
      return;
    }
  }
}

// Check if the snake touches its own body
function selfColliding() {
  let head = segments[0];
  for (let i = 1; i < segments.length; i++) {
    if (segments[i].equals(head)) return true;
  }
  return false;
}

// Statistics above the grid
function showStatistics() {
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  drawLabel('NEVER ENOUGH', 280, 22, '#91DB43', 26);
  drawLabel('Score: ' + score, 110, 54, '#FFFFFF', 17);
  text('Best: ' + max(score, highScore), 280, 54);
  text('Speed: ' + speed, 450, 54);
  textSize(15);
  drawLabel('Likes: ' + likesCollected, 110, 85, '#FF7085');
  drawLabel('Followers: ' + followersCollected, 280, 85, '#62A9FF');
  drawLabel('Notifications: ' + notificationsCollected, 450, 85, '#FFC34D');
  textStyle(NORMAL);
}

// Addiction meter
function showAddictionMeter() {
  noStroke();
  fill('#91DB43');
  textSize(16);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text('ADDICTION LEVEL', 40, 612);
  textAlign(RIGHT, CENTER);
  text(addiction + '%', 520, 612);
  fill('#303039');
  rect(40, 628, 480, 14);
  fill('#91DB43');
  rect(40, 628, 480 * addiction / 100, 14);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  drawLabel('WASD / Arrow keys to move', 280, 662, '#BBBBBB', 13);
}

// Save the high score when the game ends
function gameOver() {
  highScore = max(score, highScore);
  storeItem('neverEnoughFinalHighScore', highScore);
  gameState = 'over';
}

// Game over screen
function showGameOver() {
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  drawLabel('YOU GOT CONSUMED', 280, 100, '#D04444', 40);
  drawLabel('Final score: ' + score, 280, 185, '#FFFFFF', 23);
  text('High score: ' + highScore, 280, 220);
  textSize(18);
  drawLabel('Likes collected: ' + likesCollected, 280, 280, '#FF7085');
  drawLabel('Followers collected: ' + followersCollected, 280, 315, '#62A9FF');
  drawLabel('Notifications collected: ' + notificationsCollected, 280, 350, '#FFC34D');
  drawLabel('Addiction level: ' + addiction + '%', 280, 400, '#91DB43');
  drawLabel('Was it enough?', 280, 480, '#FFFFFF', 30);
  drawButton('PLAY AGAIN', 510);
  textStyle(NORMAL);
  drawLabel('The cycle continues.', 280, 630, '#BBBBBB', 16);
}

// Button used on both screens
function drawButton(label, y) {
  noStroke();
  fill('#91DB43');
  rect(150, y, 260, 55, 4);
  fill('#101014');
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(21);
  text(label, 280, y + 27.5);
}

// Start and restart the game
function mousePressed() {
  if (mouseX >= 150 && mouseX <= 410) {
    if (gameState === 'start' && mouseY >= 400 && mouseY <= 455) startGame();
    if (gameState === 'over' && mouseY >= 510 && mouseY <= 565) startGame();
  }
}

// Arrow keys and WASD controls
function keyPressed(event) {
  if (gameState !== 'playing') return;
  let pressed = event.code;
  if ((pressed === 'ArrowLeft' || pressed === 'KeyA') && direction !== 'right') {
    nextDirection = 'left';
  }
  if ((pressed === 'ArrowRight' || pressed === 'KeyD') && direction !== 'left') {
    nextDirection = 'right';
  }
  if ((pressed === 'ArrowUp' || pressed === 'KeyW') && direction !== 'down') {
    nextDirection = 'up';
  }
  if ((pressed === 'ArrowDown' || pressed === 'KeyS') && direction !== 'up') {
    nextDirection = 'down';
  }
  return false;
}

// Set the colour and size of text
function drawLabel(label, x, y, colour, size) {
  fill(colour);
  if (size !== undefined) textSize(size);
  text(label, x, y);
}