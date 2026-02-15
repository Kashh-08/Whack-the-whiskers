let currMoleTile;
let currMouseTile;
let score = 0;
let gameOver = false;

window.onload = function(){
    setGame();
}

function setGame() {
    //grid for board
    for (let i=0; i< 9; i++) {
        let tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile);
        document.getElementById("board").appendChild(tile);
    }

    setInterval(setMole, 1000);
    setInterval(setMouse, 2000)
}
function getRandomTile() {
    let num = Math.floor(Math.random() *9);
    return num.toString();
}

function setMole() {
    if (gameOver){
        return;
    }
    if(currMoleTile){
        currMoleTile.innerHTML = "";
    }
    let mole= document.createElement("img");
    mole.src = "./cat.png";

    let num = getRandomTile();
    if(currMouseTile && currMouseTile.id == num){
        return;
    }
    currMoleTile = document.getElementById(num);
    currMoleTile.appendChild(mole);
}

function setMouse() {
    if(gameOver) {
        return;
    }
    if (currMouseTile) {
        currMouseTile.innerHTML = "";
    }

    let mouse = document.createElement("img");
    mouse.src = "./mouse.png";

    let num = getRandomTile();
    if (currMoleTile && currMoleTile.id == num){
        return;
    }
    currMouseTile = document.getElementById(num);
    currMouseTile.appendChild(mouse);
}

function selectTile() {
    if (gameOver) {
        return
    }
    if(this == currMoleTile){score += 10;
    document.getElementById("score").innerText = score.toString(); 
}
    else if(this == currMouseTile) {
        document.getElementById("score").innerText = "GAME OVER: " + score.toString();
        gameOver = true;
    }
}
    