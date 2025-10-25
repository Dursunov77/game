const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const tileSize = 40;
const rows = 15;
const cols = 20;
canvas.width = cols * tileSize;
canvas.height = rows * tileSize;

let steps = 0;
let score = 0;
let currentLevel = 0;

// Игрок
let player = { x: 1, y: 1, color: 'lime' };

// Враги
let enemies = [
    { x: 10, y: 3, dir:1, speed:0.05 },
    { x: 15, y: 6, dir:1, speed:0.03 }
];

// Уровни (6 уровней)
const levels = [
    // Level 1
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,3,0,1,0,0,0,0,0,0,0,1],
        [1,0,1,0,1,0,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
        [1,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1],
        [1,0,1,1,1,1,1,1,0,1,1,1,0,1,0,1,0,1,0,1],
        [1,0,0,0,0,0,0,1,0,0,0,1,0,1,0,1,0,0,3,1],
        [1,1,1,1,1,1,0,1,1,1,0,1,0,1,1,1,1,1,0,1],
        [1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0,1],
        [1,0,1,1,0,1,1,1,0,1,1,1,1,1,1,1,0,1,0,1],
        [1,0,0,1,0,0,0,1,0,4,0,0,0,0,0,1,0,1,0,1],
        [1,1,0,1,1,1,0,1,1,1,1,1,0,1,0,1,0,1,0,1],
        [1,0,0,0,0,1,0,0,0,0,0,1,0,1,0,1,0,0,0,1],
        [1,0,1,1,0,1,1,1,1,1,0,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,2,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
    // Level 2
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,3,0,0,0,1,0,0,0,0,0,0,1,0,0,3,0,0,1],
        [1,0,1,1,1,0,1,0,1,1,1,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1],
        [1,1,1,0,1,1,1,0,1,0,1,1,1,1,0,1,0,1,1,1],
        [1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,3,1],
        [1,0,1,1,1,0,1,1,1,1,1,1,0,1,1,1,1,1,0,1],
        [1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1],
        [1,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,1,0,1,1,1,1,1,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
    // Level 3, 4, 5, 6 (копировать предыдущие или сделать новые)
];

// === Мультяшные функции ===
function drawPlayer() {
    const px = player.x * tileSize;
    const py = player.y * tileSize;
    ctx.fillStyle = 'lime';
    ctx.fillRect(px+5, py+5, tileSize-10, tileSize-10);
    ctx.fillStyle = 'white';
    ctx.fillRect(px+12, py+10, 5, 5);
    ctx.fillRect(px+23, py+10, 5, 5);
    ctx.fillStyle = 'black';
    ctx.fillRect(px+13, py+11, 3, 3);
    ctx.fillRect(px+24, py+11, 3, 3);
    ctx.fillStyle = 'red';
    ctx.fillRect(px+12, py+25, 12, 3);
}

function drawEnemies() {
    enemies.forEach(e => {
        const ex = e.x * tileSize;
        const ey = e.y * tileSize;
        const grad = ctx.createLinearGradient(ex, ey, ex+tileSize, ey+tileSize);
        grad.addColorStop(0, 'pink');
        grad.addColorStop(1, 'purple');
        ctx.fillStyle = grad;
        ctx.fillRect(ex+5, ey+5, tileSize-10, tileSize-10);
        ctx.fillStyle = 'white';
        ctx.fillRect(ex+12, ey+12, 6, 6);
        ctx.fillRect(ex+22, ey+12, 6, 6);
        ctx.fillStyle = 'black';
        ctx.fillRect(ex+14, ey+14, 3, 3);
        ctx.fillRect(ex+24, ey+14, 3, 3);
        ctx.fillStyle = 'white';
        ctx.fillRect(ex+16, ey+25, 8, 3);
    });
}

function drawCoins() {
    const maze = levels[currentLevel];
    for(let r=0; r<maze.length; r++){
        for(let c=0; c<maze[r].length; c++){
            if(maze[r][c]===3){
                const x = c*tileSize + tileSize/2;
                const y = r*tileSize + tileSize/2;
                ctx.beginPath();
                ctx.arc(x, y, 8 + Math.sin(Date.now()/200)*2, 0, Math.PI*2);
                ctx.fillStyle = 'yellow';
                ctx.fill();
                ctx.strokeStyle = 'orange';
                ctx.stroke();
            }
        }
    }
}

// === Основная отрисовка уровня ===
function drawLevel(){
    const maze = levels[currentLevel];
    for(let r=0; r<maze.length; r++){
        for(let c=0; c<maze[r].length; c++){
            if(maze[r][c]===1) ctx.fillStyle = '#555';
            else ctx.fillStyle = '#222';
            ctx.fillRect(c*tileSize, r*tileSize, tileSize, tileSize);
            if(maze[r][c]===4){ ctx.fillStyle='red'; ctx.fillRect(c*tileSize+10, r*tileSize+10, tileSize-20, tileSize-20);}
            if(maze[r][c]===2){ ctx.fillStyle='gold'; ctx.fillRect(c*tileSize+5, r*tileSize+5, tileSize-10, tileSize-10);}
        }
    }
    drawCoins();
    drawEnemies();
    drawPlayer();
}

// Скример
function showScreamer(){
    const screamer = document.getElementById('screamer');
    const sound = document.getElementById('screamSound');
    screamer.style.display = 'flex';
    sound.play();
    setTimeout(()=>screamer.style.display='none', 3000);
}

// Основной цикл
function gameLoop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawLevel();

    // Движение врагов
    enemies.forEach(e=>{
        e.x += e.speed*e.dir;
        if(e.x<1 || e.x>=cols-1) e.dir*=-1;
        if(Math.floor(player.x) === Math.floor(e.x) && player.y === e.y){
            player.x = 1; player.y = 1; steps = 0;
            alert('Враг! Возврат на старт уровня.');
        }
    });

    requestAnimationFrame(gameLoop);
}
gameLoop();

// Управление
document.addEventListener('keydown', e=>{
    const maze = levels[currentLevel];
    let newX = player.x;
    let newY = player.y;
    if(e.code==='ArrowUp'||e.code==='KeyW') newY--;
    if(e.code==='ArrowDown'||e.code==='KeyS') newY++;
    if(e.code==='ArrowLeft'||e.code==='KeyA') newX--;
    if(e.code==='ArrowRight'||e.code==='KeyD') newX++;

    if(maze[newY][newX] !==1){
        player.x=newX; player.y=newY; steps++;
        if(maze[newY][newX]===3){ score+=10; maze[newY][newX]=0;}
        if(maze[newY][newX]===4){ player.x=1; player.y=1; steps=0; alert('Ловушка! Возврат на старт уровня.');}
        if(maze[newY][newX]===2){
            currentLevel++;
            if(currentLevel>=levels.length){
                showScreamer();
                setTimeout(()=>{
                    alert('Поздравляем! Вы прошли все уровни! Финальный счёт: '+score);
                    player.x = 1; player.y = 1; currentLevel = 0; steps = 0; score = 0;
                }, 1000);
            } else { player.x=1; player.y=1; steps=0; }
        }
        document.getElementById('status').innerText=`Level: ${currentLevel+1} | Steps: ${steps} | Score: ${score}`;
    }
});
