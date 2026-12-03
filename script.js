
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentInput = "0";
let previousInput = "";
let operator = null;
let previousValue = null;
let shouldReset = false;

function updateDisplay() {
    currentDisplay.textContent = currentInput;
    previousDisplay.textContent = previousInput;
}

function appendNumber(number) {

    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        if (currentInput.length >= 15) return;
        currentInput += number;
    }

    updateDisplay();
}

function appendOperator(op) {

    if (currentInput === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousValue = parseFloat(currentInput);
    operator = op;

    previousInput = currentInput + " " + op;
    previousInput = previousInput.replace("*", "×")
                                 .replace("/", "÷");

    shouldReset = true;
    updateDisplay();
}

function calculate() {

    if (operator === null || previousValue === null || shouldReset) {
        return;
    }

    let currentValue = parseFloat(currentInput);
    let result;

    switch (operator) {

        case "+":
            result = previousValue + currentValue;
            break;

        case "-":
            result = previousValue - currentValue;
            break;

        case "*":
            result = previousValue * currentValue;
            break;

        case "/":
            if (currentValue === 0) {
                currentInput = "Error";
                previousInput = "Cannot divide by zero";
                operator = null;
                previousValue = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = previousValue / currentValue;
            break;

        case "%":
            result = previousValue % currentValue;
            break;

        default:
            return;
    }

    previousInput = previousValue + " " + operator + " " + currentValue + " =";

    currentInput = String(Number(result.toPrecision(12)));

    operator = null;
    previousValue = null;
    shouldReset = true;

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    previousValue = null;
    shouldReset = false;

    updateDisplay();
}

function deleteNumber() {

    if (shouldReset || currentInput === "Error") {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }

    updateDisplay();
}

// Keyboard Support

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    else if (key === ".") {
        appendNumber(".");
    }

    else if (["+", "-", "*", "/", "%"].includes(key)) {
        appendOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});

updateDisplay();
