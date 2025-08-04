// Get the display element
const display = document.getElementById('display');

// Append a value to the display
function appendToDisplay(value) {
    if (display.value === "0" && value !== "." && !isNaN(value)) {
        display.value = value; // Replace initial 0
    } else {
        display.value += value;
    }
}

// Clear entire display
function clearDisplay() {
    display.value = "0";
}

// Remove last character from display
function clearLastElement() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = "0";
    }
}

// Evaluate the expression
function calculate() {
    try {
        // Use eval safely
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
