let virTTT = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

const winPattern = [
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],

    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],

    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
]
function checkPattern(turne) {
    return winPattern.some((line) =>
        line.every(([x, y]) => virTTT[x][y] === turne)
    )
}
function isBoardFull() {
  return virTTT.every((row) => row.every((cell) => cell !== ""));
}

let turn = "O";

let oMoves = 0;
let xMoves = 0;

const cells = document.querySelectorAll(".sqr");
for (let i=0; i < cells.length; i++) {
    const cell = cells[i];

    cell.addEventListener("click", () => {
        if (turn !== "" && cell.textContent == "") {
            const id = Number(cell.dataset.id);
            const row = Math.floor(id/3);
            const col = id % 3;

            virTTT[row][col] = turn;
            cell.textContent = turn;

            console.log(virTTT)

            if (turn == "O") {
                oMoves += 1;
                turn = "X";
                cell.classList.add("O")
            } else {
                xMoves += 1;
                turn = "O";
                cell.classList.add("X")
            }

            checkWin()            
        }
    })
};

const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    virTTT = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];
    cells.forEach((cell) => {
        cell.textContent = "";
        cell.classList.remove("O", "X");
    })
    turn = "O";
    oMoves = 0;
    xMoves = 0;
})

function checkWin() {
    if (oMoves > 2 || xMoves > 2) {
        oWin = checkPattern("O"),
        xWin = checkPattern("X")

        if (oWin || xWin) {
            if (oWin) {
                console.log("Blue wins!")
                cells.forEach((cell) => {
                    cell.classList.remove("O", "X");
                    cell.classList.add("O")
                })
            } else {
                console.log("Red wins!")
                cells.forEach((cell) => {
                    cell.classList.remove("O", "X");
                    cell.classList.add("X")
                })
            }
            
            turn = ""        
        } else {
            if (isBoardFull()) {
                console.log("tie")
                turn = ""
                cells.forEach((cell) => {
                    cell.classList.remove("O", "X");
                })
            }
        }
    }
}