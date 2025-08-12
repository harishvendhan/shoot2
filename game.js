
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let player = { x: 400, y: 500, speed: 5, jumping: false, vy: 0 };
let keys = {};
let bullets = [];
let gravity = 0.5;

function drawPlayer() {
    ctx.fillStyle = 'yellow';
    ctx.fillRect(player.x, player.y, 40, 40);
}

function drawBullets() {
    ctx.fillStyle = 'red';
    bullets.forEach(b => ctx.fillRect(b.x, b.y, 5, 10));
}

function updateBullets() {
    bullets.forEach(b => b.y -= 7);
    bullets = bullets.filter(b => b.y > 0);
}

function updatePlayer() {
    if (keys['ArrowLeft']) player.x -= player.speed;
    if (keys['ArrowRight']) player.x += player.speed;
    if (player.jumping) {
        player.vy += gravity;
        player.y += player.vy;
        if (player.y >= 500) {
            player.y = 500;
            player.jumping = false;
            player.vy = 0;
        }
    }
}

function shoot() {
    bullets.push({ x: player.x + 18, y: player.y });
}

function jump() {
    if (!player.jumping) {
        player.jumping = true;
        player.vy = -10;
    }
}

document.addEventListener('keydown', e => keys[e.key] = true);
document.addEventListener('keyup', e => keys[e.key] = false);

document.getElementById('leftBtn').addEventListener('touchstart', () => keys['ArrowLeft'] = true);
document.getElementById('leftBtn').addEventListener('touchend', () => keys['ArrowLeft'] = false);
document.getElementById('rightBtn').addEventListener('touchstart', () => keys['ArrowRight'] = true);
document.getElementById('rightBtn').addEventListener('touchend', () => keys['ArrowRight'] = false);
document.getElementById('shootBtn').addEventListener('touchstart', shoot);
document.getElementById('jumpBtn').addEventListener('touchstart', jump);

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawBullets();
    updateBullets();
    updatePlayer();
    requestAnimationFrame(gameLoop);
}

gameLoop();
