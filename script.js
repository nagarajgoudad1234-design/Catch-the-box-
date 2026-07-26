const box=document.getElementById('box');
const scoreDisplay= document.getElementById('score');
let score = 0;

function moveBox(){
    const gameArea = document.getElementById('gameArea');
    const maxX = gameArea.clientWidth - box.clientWidth;
    const maxY = gameArea.clientHeight - box.clientHeight;

    const randX = Math.random() * maxX;
    const randY = Math.random() * maxY;

    box.style.left =`${randX}px`;
    box.style.top =`${randY}px`;
}

box.addEventListener('click',() =>{
    score++;
    scoreDisplay.textContent = score;
    moveBox();
});

moveBox();
