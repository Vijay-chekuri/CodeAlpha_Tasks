let display = document.getElementById("display");

function addValue(value) {
    const operators = ['+', '-', '*', '/'];
    const lastChar = display.value.slice(-1);

    if (value === '.' && display.value === '') {
        display.value = '0.';
        return;
    }

    if (value === '.' && lastChar === '.') {
        return;
    }

    if (operators.includes(value) && (display.value === '' || operators.includes(lastChar))) {
        if (value !== '-' || display.value === '' || operators.includes(lastChar)) {
            if (operators.includes(lastChar)) {
                display.value = display.value.slice(0, -1) + value;
            }
            return;
        }
    }

    display.value += value;
}

function clearScreen() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value;

        if (!expression) {
            return;
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (typeof result !== 'number' || Number.isNaN(result)) {
            throw new Error('Invalid result');
        }

        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}