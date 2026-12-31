# 🧩 Sudoku Solver

A responsive and interactive Sudoku Solver built with **HTML, CSS, Bootstrap, and JavaScript**.

Enter a Sudoku puzzle into the 9×9 grid and let the solver find the solution using a **backtracking algorithm**. User-entered numbers and solver-generated numbers are displayed in different colors for easy distinction.

## ✨ Features

- 🧩 Interactive 9×9 Sudoku grid
- ⚡ Automatic Sudoku solving
- 🔄 Backtracking algorithm
- ⌨️ Arrow-key navigation between cells
- 🎨 Different colors for user-entered and solved numbers
- ❌ Invalid Sudoku input detection
- 🧹 Clear/reset board
- 📱 Responsive Bootstrap-based interface
- 🔢 Input restricted to valid Sudoku numbers

## 🛠️ Technologies Used

- **HTML5** — Structure
- **CSS3** — Styling
- **Bootstrap 5** — Responsive UI
- **JavaScript** — Sudoku logic and interactivity

## 🧠 How It Works

The solver uses a **backtracking algorithm**:

1. Find an empty cell.
2. Try numbers from `1` to `9`.
3. Check whether the number is valid in the current:
   - Row
   - Column
   - 3×3 box
4. If valid, place the number and continue.
5. If no number works, backtrack and try another possibility.
6. Continue until the puzzle is solved or no solution exists.

## 🎨 Number Colors

- **Dark numbers** → User-entered values
- **Blue numbers** → Solver-generated values

## ⌨️ Keyboard Navigation

| Key | Action |
|---|---|
| `↑` | Move up |
| `↓` | Move down |
| `←` | Move left |
| `→` | Move right |

## 🚀 Getting Started

1. Clone the repository

```bash
git clone https://github.com/aryan6002261/sudoku.git
```

2. Navigate to the project
```bash
cd sudoku-solver
```

3. Run the application.
4. Open index.html in your browser.
5. No server or additional installation is required.

## 📁 Project Structure
```text
sudoku-solver/
│
├── sudoku.html
├── style.css
├── script.js
└── README.md
```

## 🔮 Future Improvements
- Generate random Sudoku puzzles
- Add Easy / Medium / Hard difficulty levels
- Add a Sudoku timer
- Add hints
- Add mistake highlighting
- Add dark mode
- Improve mobile support
- Add completion animation

## ✍️ Author

Aryan Sharma