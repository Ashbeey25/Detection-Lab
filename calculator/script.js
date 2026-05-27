let display = document.getElementById('display');
let currentInput = '';
let previousValue = '';
let operator = '';
let shouldResetDisplay = false;

/**
 * Appends a number to the display
 * @param {string} num - The number to append
 */
function appendNumber(num) {
    // Reset display if needed (after calculation or operator)
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }

    // Handle decimal point
    if (num === '.') {
        if (currentInput.includes('.')) return;
        if (currentInput === '') currentInput = '0';
    }

    currentInput += num;
    updateDisplay();
}

/**
 * Appends an operator to the expression
 * @param {string} op - The operator to append (+, -, *, /)
 */
function appendOperator(op) {
    if (currentInput === '') return;

    if (previousValue !== '' && operator !== '') {
        calculate();
    }

    previousValue = currentInput;
    operator = op;
    currentInput = '';
    shouldResetDisplay = false;
}

/**
 * Calculates the result of the current expression
 */
function calculate() {
    if (currentInput === '' || previousValue === '' || operator === '') return;

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentInput);

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                display.value = 'Error';
                reset();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating point errors
    result = Math.round(result * 100000000) / 100000000;

    currentInput = result.toString();
    operator = '';
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

/**
 * Clears the display and resets all values
 */
function clearDisplay() {
    reset();
    updateDisplay();
}

/**
 * Toggles the sign of the current number (positive/negative)
 */
function toggleSign() {
    if (currentInput === '') return;
    const num = parseFloat(currentInput);
    currentInput = (-num).toString();
    updateDisplay();
}

/**
 * Calculates the percentage of the current number
 */
function appendPercent() {
    if (currentInput === '') return;
    const num = parseFloat(currentInput);
    currentInput = (num / 100).toString();
    updateDisplay();
}

/**
 * Updates the display with the current input value
 */
function updateDisplay() {
    display.value = currentInput || '0';
}

/**
 * Resets all calculator state
 */
function reset() {
    currentInput = '';
    previousValue = '';
    operator = '';
    shouldResetDisplay = false;
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '+' || e.key === '-' || e.key === '*') appendOperator(e.key);
    if (e.key === '/') {
        e.preventDefault();
        appendOperator('/');
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    }
    if (e.key === 'Escape') {
        e.preventDefault();
        clearDisplay();
    }
});

// Initialize display
updateDisplay();
