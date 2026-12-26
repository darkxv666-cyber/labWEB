let displayValue = '';

function appendToDisplay(value) {
    displayValue += value;
    document.getElementById('calc-display').value = displayValue;
}

function clearDisplay() {
    displayValue = '';
    document.getElementById('calc-display').value = '';
}

function calculate() {
    try {
        displayValue = eval(displayValue).toString();
        document.getElementById('calc-display').value = displayValue;
    } catch (error) {
        document.getElementById('calc-display').value = 'Ошибка';
        displayValue = '';
    }
}
