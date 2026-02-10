<!DOCTYPE html>
<html>
<head>
    <title>Catch Game</title>
    <style>
        body{
            text-align:center;
            font-family:Arial;
            background:#111;
            color:white;
        }
        canvas{
            background:#222;
            border:3px solid white;
        }
    </style>
</head>

<body>
    <h1>Catch the Falling Box</h1>
    <p>Use LEFT and RIGHT arrow keys</p>
    <h2 id="score">Score: 0</h2>

    <canvas id="gameCanvas" width="400" height="500"></canvas>

<script>
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;

// Basket
let basket = {
    x:170,
    y:460,
    width:80,
    height:20,
    speed:7
};

// Falling box
let box = {
    x:Math.random()*350,
    y:0,
    size:20,
    speed:3
};

// Controls
let rightPressed=false;
let leftPressed=false;

document.addEventListener("keydown", keyDown);
document.addEventListener("keyup", keyUp);

function keyDown(e){
    if(e.key=="ArrowRight") rightPressed=true;
    if(e.key=="ArrowLeft") leftPressed=true;
}
function keyUp(e){
    if(e.key=="ArrowRight") rightPressed=false;
    if(e.key=="ArrowLeft") leftPressed=false;
}

// Game loop
function draw(){
    ctx.clearRect(0,0,400,500);

    // Move basket
    if(rightPressed && basket.x<320) basket.x+=basket.speed;
    if(leftPressed && basket.x>0) basket.x-=basket.speed;

    // Move falling box
    box.y += box.speed;

    // Collision detection
    if(box.y > 440 && box.x > basket.x && box.x < basket.x + basket.width){
        score++;
        document.getElementById("score").innerText="Score: "+score;
        box.y = 0;
        box.x = Math.random()*350;
        box.speed += 0.2; // increase difficulty
    }

    // Missed box
    if(box.y > 500){
        alert("Game Over! Score: "+score);
        document.location.reload();
    }

    // Draw basket
    ctx.fillStyle="lime";
    ctx.fillRect(basket.x, basket.y, basket.width, basket.height);

    // Draw box
    ctx.fillStyle="red";
    ctx.fillRect(box.x, box.y, box.size, box.size);

    requestAnimationFrame(draw);
}

draw();
</script>
</body>
</html>
