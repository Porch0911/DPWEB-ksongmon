const form = document.getElementById('calcForm');

function showOutput(message) {
    console.log(message);
    alert(message);
}

function isPositiveInteger(str) {
    return /^\d+$/.test(str);
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const leftStr = document.getElementById('leftInput').value.trim();
    const rightStr = document.getElementById('rightInput').value.trim();
    const op = document.getElementById('operator').value;

    if (!isPositiveInteger(leftStr) || !isPositiveInteger(rightStr)) {
        showOutput('Error :(');
        return;
    }

    const left = parseInt(leftStr, 10);
    const right = parseInt(rightStr, 10);

    if ((op === '/' || op === '%') && right === 0) {
        showOutput("It's over 9000!");
        return;
    }

    let result;
    switch (op) {
        case '+': result = left + right; break;
        case '-': result = left - right; break;
        case '*': result = left * right; break;
        case '/': result = left / right; break;
        case '%': result = left % right; break;
    }

    showOutput(result);
});

setInterval(function() {
    alert('Please, use me...');
}, 30000);
