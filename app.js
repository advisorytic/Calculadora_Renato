const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-screen');

let firstValue = '';
let operator = '';
let secondValue = '';
let shouldResetScreen = false;

keys.addEventListener('click', e => {
    if (e.target.matches('button')) {
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.textContent;

        if (!action) {
            handleNumber(keyContent);
        } else if (key.classList.contains('operator')) {
            handleOperator(keyContent);
        } else if (key.classList.contains('all-clear')) {
            handleClear();
        } else if (key.classList.contains('equal-sign')) {
            handleEquals();
        }
    }
});

function handleNumber(keyContent) {
    if (display.value === '0' || shouldResetScreen) {
        display.value = keyContent;
        shouldResetScreen = false;
    } else {
        display.value += keyContent;
    }
}

function handleOperator(keyContent) {
    if (firstValue && operator && !shouldResetScreen) {
        calculate();
    }
    firstValue = display.value;
    operator = keyContent;
    shouldResetScreen = true;
}

function handleClear() {
    firstValue = '';
    operator = '';
    secondValue = '';
    display.value = '0';
}

function handleEquals() {
    if (operator && !shouldResetScreen) {
        secondValue = display.value;
        calculate();
        operator = '';
    }
}

function calculate() {
    let result = '';
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(display.value);
    
    if (operator === '+') {
        result = num1 + num2;
    } else if (operator === '-') {
        result = num1 - num2;
    } else if (operator === '×') {
        result = num1 * num2;
    } else if (operator === '÷') {
        result = num1 / num2;
    }
    
    display.value = result;
    firstValue = result;
    shouldResetScreen = true;
}