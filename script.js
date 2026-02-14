let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;

    // Change display color based on input
    if (['+', '-', '*', '/'].includes(value)) {
        display.style.color = "#ff9500"; // operator color
    } else {
        display.style.color = "#00ffcc"; // number color
    }
}

function clearDisplay() {
    display.value = "";
    display.style.color = "#00ffcc";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
        display.style.color = "#4cd964"; // result color
    } catch {
        display.value = "Error";
        display.style.color = "red";
    }
}
