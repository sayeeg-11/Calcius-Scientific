let string = "";
let memory = 0;
const input = document.querySelector('.display'); // select the display input
const buttons = document.querySelectorAll('.button');
const scientificButtons = document.querySelector('.scientific-buttons');

// Factorial function
function factorial(n) {
  n = Number(n);
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Parse scientific expressions
function parseExpression(expr) {
  return expr
    .replace(/π/g, Math.PI)
    .replace(/e/g, Math.E)
    .replace(/√\(/g, 'Math.sqrt(')
    .replace(/\^/g, '**')
    .replace(/(\d+)!/g, 'factorial($1)') // handles integer factorials
    ..replace(/sin\(/g, 'Math.sin((Math.PI/180)*')
.replace(/cos\(/g, 'Math.cos((Math.PI/180)*')
.replace(/tan\(/g, 'Math.tan((Math.PI/180)*')
    .replace(/ln\(/g, 'Math.log(')
    .replace(/log\(/g, 'Math.log10(');
}

// Map for scientific button insertions
const scientificMap = {
  'sin': 'sin(',
  'cos': 'cos(',
  'tan': 'tan(',
  '√': '√(',
  'ln': 'ln(',
  'log': 'log(',
  '(': '(',
  ')': ')',
  'π': 'π',
  'e': 'e',
  '!': '!'
};

// Toggle scientific mode
document.querySelector('.toggle-scientific').addEventListener('click', () => {
  scientificButtons.classList.toggle('hidden');
});

// Button click logic
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.innerHTML;

    // Skip the toggle button entirely
    if (button.classList.contains('toggle-scientific')) return;

    // Equal
    if (button.classList.contains('equal')) {
      try {
        const result = eval(parseExpression(string));
        input.value = result;
        string = result.toString(); // store result for chaining
      } catch {
        input.value = 'Error';
        string = '';
      }
    } 
    // Clear
    else if (button.classList.contains('bg-red')) {
      string = '';
      input.value = '';
    } 
    // Memory buttons
    else if (button.classList.contains('memory')) {
      try {
        if (value === 'M+') memory += Number(eval(parseExpression(string)) || 0);
        else if (value === 'M-') memory -= Number(eval(parseExpression(string)) || 0);
        else if (value === 'MR') {
          input.value = memory;
          string = memory.toString();
        } 
        else if (value === 'MC') memory = 0;
      } catch {
        input.value = 'Error';
        string = '';
      }
    } 
    // Scientific functions
    else if (button.classList.contains('func')) {
      string += scientificMap[value] || '';
      input.value = string;
    } 
    // Numbers / operators
    else {
      string += value;
      input.value = string;
    }
  });
});
