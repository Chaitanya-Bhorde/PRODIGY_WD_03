 const boxes = document.querySelectorAll(".box");
const message = document.getElementById("gameMessage");
const restartBtn = document.getElementById("restartGame");
const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const aiPlayerBtn = document.getElementById("aiPlayerBtn");

let boardState = ["","","","","","","","",""];
let currentTurn = "X";
let gameOn = false;
let aiMode = false;

const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];


twoPlayerBtn.onclick = () => startGame(false);
aiPlayerBtn.onclick = () => startGame(true);

function startGame(isAI) {
    aiMode = isAI;
    resetGame();
    gameOn = true;
    message.textContent = "Player X Turn";
    twoPlayerBtn.classList.remove("active");
    aiPlayerBtn.classList.remove("active");
    if(isAI) aiPlayerBtn.classList.add("active");
    else twoPlayerBtn.classList.add("active");
}


boxes.forEach(box => {
    box.addEventListener("click", () => {
        const pos = box.getAttribute("data-pos");
        if (!gameOn || boardState[pos] !== "") return;

        playMove(pos, currentTurn);

        if (checkWinner()) return;

        currentTurn = currentTurn === "X" ? "O" : "X";
        message.textContent = "Player " + currentTurn + " Turn";

        if (aiMode && currentTurn === "O") {
            setTimeout(aiMove, 500);
        }
    });
});


function playMove(pos, player) {
    boardState[pos] = player;
    boxes[pos].textContent = player;
    boxes[pos].classList.add(player);
}


function aiMove() {
    let emptySpots = boardState
        .map((v,i) => v === "" ? i : null)
        .filter(v => v !== null);

    if (emptySpots.length === 0) return;

    let randomSpot = emptySpots[Math.floor(Math.random() * emptySpots.length)];
    playMove(randomSpot, "O");

    if (checkWinner()) return;

    currentTurn = "X";
    message.textContent = "Player X Turn";
}


function checkWinner() {
    for (let combo of winCombos) {
        let [a,b,c] = combo;
        if (
            boardState[a] &&
            boardState[a] === boardState[b] &&
            boardState[a] === boardState[c]
        ) {
            message.textContent = "Player " + boardState[a] + " Wins";
            message.classList.add("blink-text");
           
            [a,b,c].forEach(i => boxes[i].classList.add("winner-glow"));
            gameOn = false;
            return true;
        }
    }

    if (!boardState.includes("")) {
        message.textContent = "Game Draw";
        message.classList.add("blink-text");
        gameOn = false;
        return true;
    }
    return false;
}


function resetGame() {
    boardState = ["","","","","","","","",""];
    boxes.forEach(b => {
        b.textContent = "";
        b.className = "box";
    });
    currentTurn = "X";
    message.classList.remove("blink-text");
    message.textContent = "Select Game Mode";
}

restartBtn.onclick = resetGame;
