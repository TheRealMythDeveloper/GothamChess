
const board = document.getElementById("chessboard"); 
const chess = new Chess();

let engineReady = false; 
var engineThinking = false;
console.log("Starting turn:", chess.turn());
console.log("Engine ready:", engineReady);
const engineLevels = {
    beginner: 1,
    intermediate: 3,
    hard: 10,
    grandmaster: 20
};
const difficulties = document.querySelectorAll(".difficulty-option");
let selectedDifficulty = "beginner";
difficulties.forEach(button => {
    button.addEventListener("click", () => {
selectedDifficulty = button.dataset.level;
        difficulties.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });
});    
const startGame = document.getElementById("startGame");
const gameScreen = document.getElementById("gameScreen");
const homeScreen = document.querySelector("main");
startGame.addEventListener("click", () => {
    homeScreen.style.display = "none";
    gameScreen.style.display ="block";
    createBoard();
    updateGameStatus();
    document.getElementById("opponentDifficulty").textContent = "Difficulty: "+ selectedDifficulty;
});

document.getElementById("backHome").addEventListener("click", () => {
    gameScreen.style.display = "none";
    homeScreen.style.display = "block";
});
document.getElementById("gameStatus").textContent = "Loading engine script...";
const engine = new Worker("engine/stockfish-19-lite-single.js");
engine.postMessage("uci");
document.getElementById("gameStatus").textContent = "Starting Stockfish...";

engine.onerror = function(error) {
    document.getElementById("gameStatus").textContent = "Engine failed to load!";
    console.log("ENGINE ERROR:", error);
};

engine.onmessage = function(event) {
    document.getElementById("gameStatus").textContent = "Received: " + event.data;
    const message = event.data;
    console.log("STOCKFISH:", message);
    if (message === "uciok") {
        document.getElementById("gameStatus").textContent = "UCI received. Checking engine...";
        engine.postMessage("isready");
    }
    if (message === "readyok") { 
        engineReady = true;
        document.getElementById("gameStatus").textContent = "Stockfish initialized!";
    }
    if (typeof message === "string" && message.startsWith("bestmove")) {
        const bestMove = message.split(" ")[1];
        if (bestMove && bestMove !== "(none)") {
            chess.move({
                from: bestMove.substring(0, 2),
                to: bestMove.substring(2, 4),
                promotion: bestMove.substring(4, 5) || "q"
            });
            createBoard();
            updateGameStatus();
        }
        engineThinking = false;
    }
};

 
      
function createBoard() {  
    board.innerHTML = "";              
    const pieces = {
        r: "♜", n: "♞", b: "♝", q: "♛",
    k: "♚", p: "♟",
        R: "♖", N: "♘", B: "♗",
        Q: "♕", K: "♔", P: "♙"
    };
//took me far too long to collect these

const position = chess.board();
position.forEach((row,rowIndex) => { 
    row.forEach((peice, colIndex)=> {
        const square = document.createElement("div");
        square.classList.add("square");
        if ((rowIndex + colIndex) % 2 === 0) {
            square.classList.add("light");
        } else {
            square.classList.add("dark");
        }
        square.dataset.square = "abcdefgh"[colIndex] + (8 - rowIndex);

        if (peice) {
    square.textContent = pieces[peice.color === "w" ? peice.type.toUpperCase() : peice.type];
    square.style.color = peice.color === "w" ? "#fff" : "#111";
}
        board.appendChild(square);
        square.addEventListener("click", () => {
    movePeice(square.dataset.square);
});
    });
});

}

createBoard();
let selectedSquare = null;
function updateGameStatus(move = null) {
    const status = document.getElementById("gameStatus");
    if (chess.in_checkmate()) {
       status.textContent = "CHECKMATE! " + (chess.turn() === "w" ? "Black" : "White") + " wins!";
    }
    else if (chess.in_stalemate()) {
        status.textContent = "Draw! Stalemate.";
    } else if (chess.in_draw()) {
        status.textContent = "Draw.";
    }
    else if (chess.in_check() ) {
        status.textContent = "Check" + (chess.turn() === "w" ? "White" : "Black") + " is in check."; 
    }
        else if (move && move.captured) {
        status.textContent = "Captured a piece! " + 
            (chess.turn() === "w" ? "White" : "Black") + " to move.";
    }
    else {
        status.textContent = 
            (chess.turn() === "w" ? "White" : "Black") + " to move.";
    }

}
function movePeice(square) {
    if (chess.turn() === "b" || engineThinking || !engineReady) {
    return;
}
    if (selectedSquare === null) {
        const peice = chess.get(square);
        if (!peice || peice.color !== chess.turn()){return;}
        selectedSquare = square;
        showMoves(square);
        return;
    }
    const move = chess.move({from: selectedSquare, to:square, promotion:"q"});
    selectedSquare = null;
    createBoard();

if (move) {
    updateGameStatus(move);
    if (!chess.game_over()) {
        computerMove();
}
}
}
function showMoves(square) {
    const moves = chess.moves({
square: square, verbose: true
    });
createBoard();
document.querySelectorAll(".square").forEach(tile => {
    if (tile.dataset.square === square) {
        tile.classList.add("selected-square");
    }
    if (moves.some(move => move.to === tile.dataset.square)) {
        tile.classList.add("possible-move");
    }
});
}
function computerMove() {
    if (!engineReady || chess.game_over()) {
        return;
    }
    engineThinking = true;
    document.getElementById("gameStatus").textContent = "Gotham is thinking";
    engine.postMessage("setoption name Skill Level value " + engineLevels[selectedDifficulty]);
    engine.postMessage("position fen " + chess.fen());
    engine.postMessage("go depth " + engineLevels[selectedDifficulty]);
}