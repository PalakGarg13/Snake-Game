let gameContainer = document.querySelector(".game-container");

let foodX,foodY; 
let headX = 12,headY=12;
let velocityX = 0,velocityY = 0;

function generateFood(){
foodX = Math.floor(Math.random()*25)+1;
foodY = Math.floor(Math.random()*25)+1;
}
function gameOver()
{ headX = 12;
    headY = 12;
    generateFood();
    velocityX = 0;
    velocityY = 0;
    alert("Game Over");
}
function renderGame(){
  let updateGame = `<div class = "food" style="grid-area: ${foodY}/${foodX};"></div>`;
  headX+=velocityX;
  headY+=velocityY;
if(headX==0||headY==0||headX==26||headY == 26){
    gameOver();
}
  updateGame += `<div class = "snake" style = "grid-area: ${headY}/${headX};"></div>`;
  gameContainer.innerHTML = updateGame;
}

generateFood();
setInterval(renderGame,150);

//foodY will tells in which row we are and foodX will tells us in which column we are

document.addEventListener("keydown",function(e){
    console.log(e.key);
    let key = e.key;
    if(key == "ArrowUp" && velocityY!=1){
        velocityX =  0;
        velocityY = -1;

    }else if(key == "ArrowDown" && velocityY!=-1){
        velocityX = 0;
        velocityY = 1;

    }else if(key == "ArrowLeft" && velocityX!=1){
        velocityY = 0;
        velocityX = -1;

    }else if(key == "ArrowRight" && velocityX!=-1){
        velocityY = 0;
        velocityX = 1;
    }
})

