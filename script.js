let calculationFinished = false;


// =========================
// NUMBER BUTTONS
// =========================

function press(number) {

    let display = document.querySelector(".display");

    if (calculationFinished) {

        display.innerText = number;

        calculationFinished = false;

        return;
    }

    if (display.innerText === "0") {

        display.innerText = number;

    }

    else {

        let current = display.innerText;

        // If the display ends with an operator,
        // add a space before the new number.
        if (/[+\-*/]\s*$/.test(current)) {

            display.innerText = current.trimEnd() + " " + number;

        }

        // Otherwise, continue the current number normally.
        else {

            display.innerText = current + number;

        }

    }

}


// =========================
// ADD
// =========================

function add() {

    addOperator(" + ");

}


// =========================
// SUBTRACT
// =========================

function subtract() {

    addOperator(" - ");

}


// =========================
// MULTIPLY
// =========================

function multiply() {

    addOperator(" * ");

}


// =========================
// DIVIDE
// =========================

function divide() {

    addOperator(" / ");

}


// =========================
// OPERATOR FUNCTION
// =========================

function addOperator(operator) {

    let display = document.querySelector(".display");

    let current = display.innerText;

    if (calculationFinished) {

        calculationFinished = false;

    }

    // Remove any operator already at the end

    current = current.replace(/(\s*[+\-*/]\s*)+$/, "");

    // Add the new operator

    display.innerText = current + operator;

}


// =========================
// CALCULATE
// =========================

async function calculate() {

    let display = document.querySelector(".display");

    let expression = display.innerText;


    // Find the operator

    let match = expression.match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)$/);


    if (!match) {

        display.innerText = "Error";

        calculationFinished = true;

        return;
    }


    let num1 = match[1];

    let operator = match[2];

    let num2 = match[3];


    // Send the numbers to PHP

    let formData = new URLSearchParams();

    formData.append("num1", num1);

    formData.append("operator", operator);

    formData.append("num2", num2);


    try {

        let response = await fetch("calculate.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },

            body: formData

        });


        let result = await response.text();


        display.innerText = result;

        calculationFinished = true;

    }

    catch (error) {

        display.innerText = "Server Error";

        calculationFinished = true;

    }

}


// =========================
// CLEAR
// =========================

function clearDisplay() {

    let display = document.querySelector(".display");

    display.innerText = "0";

    calculationFinished = false;

}


// =========================
// DECIMAL
// =========================

function decimal() {

    let display = document.querySelector(".display");

    let current = display.innerText;

    if (calculationFinished) {

        display.innerText = "0.";

        calculationFinished = false;

        return;

    }

    let lastNumber = current.split(" ").pop();

    if (!lastNumber.includes(".")) {

        display.innerText = current + ".";

    }

}


// =========================
// BACKSPACE
// =========================

function backspace() {

    let display = document.querySelector(".display");

    let current = display.innerText;

    if (current === "0") {

        return;

    }

    if (current.length <= 1) {

        display.innerText = "0";

        return;

    }

    display.innerText = current.slice(0, -1);

}


// =========================
// KEYBOARD SUPPORT
// =========================

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (key >= "0" && key <= "9") {

        press(key);

    }

    else if (key === ".") {

        decimal();

    }

    else if (key === "+") {

        add();

    }

    else if (key === "-") {

        subtract();

    }

    else if (key === "*") {

        multiply();

    }

    else if (key === "/") {

        divide();

    }

    else if (
        key === "Enter" ||
        key === "=" ||
        event.code === "NumpadEnter"
    ) {

        event.preventDefault();

        calculate();

    }

    else if (key === "Backspace") {

        event.preventDefault();

        backspace();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

});
