const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();

const board = document.querySelector('#game-board');
const context = board.getContext('2d');
const scoreElement = document.querySelector('#score');
const highScoreElement = document.querySelector('#high-score');
const statusElement = document.querySelector('#game-status');
const startButton = document.querySelector('#start-game');
const pauseButton = document.querySelector('#pause-game');
const restartButton = document.querySelector('#restart-game');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

const gridSize = 20;
const cellSize = board.width / gridSize;
const directions = {
  up: { x: 0, y: -1 }, down: { x: 0, y: 1 },
  left: { x: -1, y: 0 }, right: { x: 1, y: 0 }
};
const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };
let snake;
let food;
let enemy;
let direction;
let nextDirection;
let score = 0;
let highScore = Number(localStorage.getItem('loop-high-score') || 0);
let timerId = null;
let gameStarted = false;
let paused = false;

highScoreElement.textContent = highScore;

function samePosition(first, second) {
  return first.x === second.x && first.y === second.y;
}

function randomPosition() {
  return { x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) };
}

function openPosition() {
  let position;
  do { position = randomPosition(); }
  while (snake.some((part) => samePosition(part, position)) || samePosition(position, food) || (enemy && samePosition(position, enemy)));
  return position;
}

function resetGame() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  direction = 'right';
  nextDirection = 'right';
  score = 0;
  food = { x: 15, y: 10 };
  enemy = { x: 5, y: 5 };
  scoreElement.textContent = score;
  statusElement.textContent = '대기 중';
  draw();
}

function drawCell(position, color, radius = 0.25) {
  context.fillStyle = color;
  const x = position.x * cellSize + 2;
  const y = position.y * cellSize + 2;
  const size = cellSize - 4;
  if (typeof context.roundRect === 'function') {
    context.beginPath();
    context.roundRect(x, y, size, size, cellSize * radius);
    context.fill();
  } else {
    context.fillRect(x, y, size, size);
  }
}

function draw() {
  context.fillStyle = '#10283a';
  context.fillRect(0, 0, board.width, board.height);
  context.strokeStyle = 'rgba(255,255,255,.05)';
  for (let index = 1; index < gridSize; index += 1) {
    context.beginPath(); context.moveTo(index * cellSize, 0); context.lineTo(index * cellSize, board.height); context.stroke();
    context.beginPath(); context.moveTo(0, index * cellSize); context.lineTo(board.width, index * cellSize); context.stroke();
  }
  drawCell(food, '#f0a202', 0.5);
  if (enemy) { drawCell(enemy, '#e35d6a', 0.3); context.font = `${cellSize * .7}px sans-serif`; context.fillText('🍄', enemy.x * cellSize + 3, enemy.y * cellSize + cellSize - 4); }
  snake.forEach((part, index) => drawCell(part, index === 0 ? '#8ce3c1' : '#42b99a', 0.3));
}

function endGame() {
  clearInterval(timerId);
  timerId = null;
  gameStarted = false;
  paused = false;
  pauseButton.disabled = true;
  pauseButton.textContent = '일시정지';
  statusElement.textContent = '게임 오버';
  startButton.textContent = '다시 시작';
  if (score > highScore) {
    highScore = score;
    localStorage.setItem('loop-high-score', String(highScore));
    highScoreElement.textContent = highScore;
  }
}

function tick() {
  direction = nextDirection;
  const head = { x: snake[0].x + directions[direction].x, y: snake[0].y + directions[direction].y };
  const hitWall = head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize;
  const hitSelf = snake.some((part) => samePosition(part, head));
  if (hitWall || hitSelf || samePosition(head, enemy)) { endGame(); return; }
  snake.unshift(head);
  if (samePosition(head, food)) {
    score += 10;
    scoreElement.textContent = score;
    food = openPosition();
    if (score % 30 === 0) enemy = openPosition();
  } else snake.pop();
  draw();
}

function setDirection(name) {
  if (!directions[name] || name === opposite[nextDirection]) return;
  nextDirection = name;
}

function startGame() {
  if (timerId) clearInterval(timerId);
  resetGame();
  gameStarted = true;
  paused = false;
  statusElement.textContent = '진행 중';
  startButton.textContent = '다시 시작';
  pauseButton.disabled = false;
  timerId = setInterval(() => { if (!paused) tick(); }, 160);
  board.focus();
}

function togglePause() {
  if (!gameStarted) return;
  paused = !paused;
  pauseButton.textContent = paused ? '계속하기' : '일시정지';
  statusElement.textContent = paused ? '일시정지' : '진행 중';
}

document.addEventListener('keydown', (event) => {
  const keyMap = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
  if (keyMap[event.key]) { event.preventDefault(); setDirection(keyMap[event.key]); }
  if (event.key === ' ') { event.preventDefault(); togglePause(); }
});
document.querySelectorAll('[data-direction]').forEach((button) => button.addEventListener('click', () => setDirection(button.dataset.direction)));
startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);
pauseButton.addEventListener('click', togglePause);
menuToggle.addEventListener('click', () => { const open = mainNav.classList.toggle('is-open'); menuToggle.setAttribute('aria-expanded', String(open)); });
mainNav.addEventListener('click', (event) => { if (event.target.matches('a')) { mainNav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); } });

resetGame();
