let currentPlayer = 1;

let player1Score = 0;
let player2Score = 0;

let player1Break = 0;
let player2Break = 0;

let player1Frames = 0;
let player2Frames = 0;

let lastPoints = 0;

/* ADD POINTS */
function addPoints(points){

  if(currentPlayer === 1){

    player1Score += points;
    player1Break += points;

    document.getElementById("player1Points").innerText =
    player1Score;

    document.getElementById("player1Break").innerText =
    player1Break;

  }else{

    player2Score += points;
    player2Break += points;

    document.getElementById("player2Points").innerText =
    player2Score;

    document.getElementById("player2Break").innerText =
    player2Break;
  }

  lastPoints = points;
}

/* SWITCH PLAYER */
function switchPlayer(){

  if(currentPlayer === 1){

    currentPlayer = 2;

    player1Break = 0;

    document.getElementById("player1Break").innerText = 0;

    document.getElementById("turnPlayer").innerText =
    document.getElementById("player2Name").value;

  }else{

    currentPlayer = 1;

    player2Break = 0;

    document.getElementById("player2Break").innerText = 0;

    document.getElementById("turnPlayer").innerText =
    document.getElementById("player1Name").value;
  }
}

/* ADD FRAME */
function addFrame(){

  if(currentPlayer === 1){

    player1Frames++;

    document.getElementById("player1Frames").innerText =
    player1Frames;

  }else{

    player2Frames++;

    document.getElementById("player2Frames").innerText =
    player2Frames;
  }

  player1Score = 0;
  player2Score = 0;

  player1Break = 0;
  player2Break = 0;

  document.getElementById("player1Points").innerText = 0;
  document.getElementById("player2Points").innerText = 0;

  document.getElementById("player1Break").innerText = 0;
  document.getElementById("player2Break").innerText = 0;
}

/* UNDO */
function undoPoints(){

  if(currentPlayer === 1){

    player1Score -= lastPoints;
    player1Break -= lastPoints;

    if(player1Score < 0) player1Score = 0;
    if(player1Break < 0) player1Break = 0;

    document.getElementById("player1Points").innerText =
    player1Score;

    document.getElementById("player1Break").innerText =
    player1Break;

  }else{

    player2Score -= lastPoints;
    player2Break -= lastPoints;

    if(player2Score < 0) player2Score = 0;
    if(player2Break < 0) player2Break = 0;

    document.getElementById("player2Points").innerText =
    player2Score;

    document.getElementById("player2Break").innerText =
    player2Break;
  }

  lastPoints = 0;
}

/* RESET */
function resetGame(){

  player1Score = 0;
  player2Score = 0;

  player1Break = 0;
  player2Break = 0;

  player1Frames = 0;
  player2Frames = 0;

  currentPlayer = 1;

  document.getElementById("player1Points").innerText = 0;
  document.getElementById("player2Points").innerText = 0;

  document.getElementById("player1Break").innerText = 0;
  document.getElementById("player2Break").innerText = 0;

  document.getElementById("player1Frames").innerText = 0;
  document.getElementById("player2Frames").innerText = 0;

  document.getElementById("turnPlayer").innerText =
  document.getElementById("player1Name").value;
}