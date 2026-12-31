const displayEl = document.getElementById("displayEl");
const history = document.getElementById("history");

let num1 = "";
let num2 = "";
let result = "";
let newDigit = false;
let calCommand = "";

function inputNumber(num) {
  if (num === "." && displayEl.textContent.includes(".")) {
    return;
  }

  if (newDigit === false) {
    if (displayEl.textContent === "0") {
      displayEl.textContent = num;
    } else {
      displayEl.textContent += num;
    }

    num1 = displayEl.textContent;
  } else {
    if (displayEl.textContent === "0") {
      displayEl.textContent = num;
    } else {
      displayEl.textContent += num;
    }

    num2 = displayEl.textContent;
  }
}


function inputOperator(op) {
  calCommand = op;
  history.textContent = `${num1} ${op}`;
  displayEl.textContent = "0";
  newDigit = true;
}


function calculate() {
  if (num1 === "" || num2 === "") return;

  if (calCommand === "+") {
    result = Number(num1) + Number(num2);
  }

  else if (calCommand === "-") {
    result = Number(num1) - Number(num2);
  }

  else if (calCommand === "*") {
    result = Number(num1) * Number(num2);
  }

  else if (calCommand === "/") {
    result = Number(num1) / Number(num2);
  }

  history.textContent = `${num1} ${calCommand} ${num2}`;
  displayEl.textContent = result;

  num1 = String(result);
  num2 = "";
  newDigit = false;
}


function clearDisplay() {
  displayEl.textContent = "0";
  history.textContent = "";

  num1 = "";
  num2 = "";
  result = "";
  calCommand = "";
  newDigit = false;
}


function deleteValue() {
  let current = displayEl.textContent;

  if (current.length > 1) {
    displayEl.textContent = current.slice(0, -1);
  } else {
    displayEl.textContent = "0";
  }

  if (newDigit) {
    num2 = displayEl.textContent;
  } else {
    num1 = displayEl.textContent;
  }
}