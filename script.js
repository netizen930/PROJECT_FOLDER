const cells = document.querySelectorAll(".cell");
const restartBtn = document.getElementById("restart");

const playerBtn = document.getElementById("playerBtn");
const botBtn = document.getElementById("botBtn");

let currentPlayer = "X";
let playWithBot = false;
let gameOver = false;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

playerBtn.onclick = () => {
    playWithBot = false;
    restartGame();
    alert("Player vs Player Mode");
};

botBtn.onclick = () => {
    playWithBot = true;
    restartGame();
    alert("Player vs Computer Mode");
};

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        if (gameOver) return;

        if (cell.textContent !== "") return;

        cell.textContent = currentPlayer;

        if (checkWinner(currentPlayer)) {
            alert(currentPlayer + " Wins!");
            gameOver = true;
            return;
        }

        if (isDraw()) {
            alert("Draw!");
            gameOver = true;
            return;
        }

        if (playWithBot) {

            currentPlayer = "O";

            setTimeout(() => {

                botMove();

                if (checkWinner("O")) {
                    alert("Computer Wins!");
                    gameOver = true;
                    return;
                }

                if (isDraw()) {
                    alert("Draw!");
                    gameOver = true;
                    return;
                }

                currentPlayer = "X";

            }, 500);

        } else {

            currentPlayer = currentPlayer === "X" ? "O" : "X";

        }

    });

});

function botMove() {

    let empty = [];

    cells.forEach((cell, index) => {

        if (cell.textContent === "") {

            empty.push(index);

        }

    });

    if (empty.length === 0) return;

    let random = empty[Math.floor(Math.random() * empty.length)];

    cells[random].textContent = "O";

}

function checkWinner(player) {

    return winPatterns.some(pattern => {

        return pattern.every(index => {

            return cells[index].textContent === player;

        });

    });

}

function isDraw() {

    return [...cells].every(cell => cell.textContent !== "");

}

function restartGame() {

    cells.forEach(cell => {

        cell.textContent = "";

    });

    currentPlayer = "X";

    gameOver = false;

}

restartBtn.onclick = restartGame;