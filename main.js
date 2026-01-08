
const moves=["rock","paper","scissors"];
const emoji={rock:"👊",paper:"✋",scissors:"✌️"};

let player=0, cpu=0, rounds=0;
let bestOf=3;

const playerScore=document.getElementById("playerScore");
const compScore=document.getElementById("compScore");
const roundsEl=document.getElementById("rounds");
const result=document.getElementById("roundResult");
const playerHand=document.getElementById("playerHand");
const compHand=document.getElementById("compHand");
const modal=document.getElementById("endModal");
const endTitle=document.getElementById("endTitle");
const endScore=document.getElementById("endScore");

document.querySelectorAll(".choice").forEach(c=>{
  c.onclick=()=>play(c.dataset.move);
});

document.getElementById("bestOf").onchange=e=>{
  bestOf=parseInt(e.target.value);
  resetRPS();
};

document.getElementById("reset").onclick=resetRPS;

function cpuMove(){
  return moves[Math.floor(Math.random()*3)];
}

function decide(p,c){
  if(p===c)return"draw";
  if((p==="rock"&&c==="scissors")||(p==="paper"&&c==="rock")||(p==="scissors"&&c==="paper"))return"win";
  return"lose";
}

function play(p){
  if(isOver())return;
  const c=cpuMove();
  const r=decide(p,c);
  rounds++;

  playerHand.textContent=emoji[p];
  compHand.textContent=emoji[c];

  if(r==="win"){player++;result.textContent="You Win!";result.className="result win";}
  else if(r==="lose"){cpu++;result.textContent="You Lose!";result.className="result lose";}
  else{result.textContent="Draw";result.className="result draw";}

  update();
  if(isOver())endGame();
}

function isOver(){
  const need=Math.floor(bestOf/2)+1;
  return player>=need||cpu>=need;
}

function endGame(){
  modal.classList.add("active");
  if(player>cpu){
    endTitle.textContent="🏆 You Won!";
  }else{
    endTitle.textContent="💀 You Lost";
  }
  endScore.textContent=`${player} - ${cpu}`;
}

function update(){
  playerScore.textContent=player;
  compScore.textContent=cpu;
  roundsEl.textContent=rounds;
}

function resetRPS(){
  player=cpu=rounds=0;
  update();
  modal.classList.remove("active");
  playerHand.textContent="❔";
  compHand.textContent="❔";
  result.textContent="Make your move";
  result.className="result draw";
}

window.resetRPS=resetRPS;
