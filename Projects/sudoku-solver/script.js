const size = 9;
const cells = document.querySelectorAll(".sudoku-cell");
let board = Array.from({ length: size }, () => Array(size).fill(0));

// read HTML input values into the board array
function fillBoard() {
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {

            const index = i * size + j;
            const cell = cells[index];

            board[i][j] = parseInt(cell.value) || 0;

            if (board[i][j] !== 0) {
                cell.classList.add("user-number");
                cell.classList.remove("solved-number");
            } else {
                cell.classList.remove("user-number", "solved-number");
            }
        }
    }
}

// check if a number can be placed in a specific cell without violating Sudoku rules
function validCell(board, row, col, num) {

    // Check row
    for (let i = 0; i < size; i++) {
        if (board[row][i] === num) {
            return false;
        }
    }

    // Check column
    for (let i = 0; i < size; i++) {
        if (board[i][col] === num) {
            return false;
        }
    }

    // Check 3x3 grid
    const gridRow = row - row % 3;
    const gridCol = col - col % 3;

    for (let i = gridRow; i < gridRow + 3; i++) {
        for (let j = gridCol; j < gridCol + 3; j++) {

            if (board[i][j] === num) {
                return false;
            }
        }
    }

    return true;
}

// Sudoku Solver using backtracking algorithm
function solveSudoku(board) {

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {

            if (board[row][col] === 0) {

                for (let num = 1; num <= size; num++) {

                    if (validCell(board, row, col, num)) {

                        board[row][col] = num;

                        if (solveSudoku(board)) {
                            return true;
                        }

                        // Backtrack
                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

// Check if the initial board is valid (no duplicates in rows, columns, or 3x3 grids)
function isValidBoard(board) {

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {

            const num = board[row][col];

            if (num === 0) {
                continue;
            }

            // Temporarily remove number
            board[row][col] = 0;

            if (!validCell(board, row, col, num)) {
                board[row][col] = num;
                return false;
            }

            board[row][col] = num;
        }
    }

    return true;
}

// put the solved board values back into the HTML input fields
function displayBoard() {
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {

            const index = i * size + j;

            if (cells[index].value === "") {
                cells[index].classList.add("solved-number");
            }

            cells[index].value = board[i][j];
        }
    }
}

// clear the board and reset all input fields
function clearBoard() {

    board = Array.from(
        { length: size },
        () => Array(size).fill(0)
    );

    cells.forEach(cell => {
        cell.value = "";
    });
}

// solve the Sudoku puzzle when the "Solve" button is clicked
function solve() {

    fillBoard();

    // Check whether the given numbers conflict
    if (!isValidBoard(board)) {
        alert("Invalid Sudoku! There are duplicate numbers.");
        return;
    }

    // Try to solve
    if (solveSudoku(board)) {
        displayBoard();
    } else {
        alert("This Sudoku cannot be solved.");
    }
}

// arrow key navigation for the Sudoku grid
cells.forEach((cell, index) => {
    cell.addEventListener("keydown", function (event) {
        let newIndex = index;

        switch (event.key) {

            case "ArrowLeft":
                if (index % size !== 0) {
                    newIndex = index - 1;
                }
                break;

            case "ArrowRight":
                if (index % size !== size - 1) {
                    newIndex = index + 1;
                }
                break;

            case "ArrowUp":
                if (index >= size) {
                    newIndex = index - size;
                }
                break;

            case "ArrowDown":
                if (index < size * (size - 1)) {
                    newIndex = index + size;
                }
                break;

            default:
                return;
        }

        // Prevent the page from scrolling
        event.preventDefault();

        // Move focus
        cells[newIndex].focus();

        // Select the existing value
        cells[newIndex].select();
    });
});