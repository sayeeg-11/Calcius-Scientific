let string = "";
let memory = 0;
const input = document.querySelector('.display'); // select the display input
const buttons = document.querySelectorAll('.button');
const scientificButtons = document.querySelector('.scientific-buttons');

// Factorial function
function factorial(n) {
  n = Number(n);
  if (!Number.isInteger(n) || n < 0) return NaN; // only non-negative integers
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Degree-aware trig functions
function sinDeg(x) { return Math.sin(x * Math.PI / 180); }
function cosDeg(x) { return Math.cos(x * Math.PI / 180); }
function tanDeg(x) { return Math.tan(x * Math.PI / 180); }

// Parse scientific expressions
function parseExpression(expr) {
  return expr
    // constants
    .replace(/π/g, "Math.PI")
    .replace(/\be\b/g, "Math.E")

    // roots & powers
    .replace(/√\(/g, "Math.sqrt(")
    .replace(/√(\d+(\.\d+)?)/g, "Math.sqrt($1)") // √9 or √9.5
    .replace(/\^/g, "**")

    // factorial (numbers and (expr)!)
    .replace(/(\d+)!/g, "factorial($1)")
    .replace(/\(([^()]+)\)!/g, "factorial($1)")

    // trig (degree mode)
    .replace(/sin\(/g, "sinDeg(")
    .replace(/cos\(/g, "cosDeg(")
    .replace(/tan\(/g, "tanDeg(")

    // logs
    .replace(/ln\(/g, "Math.log(")
    .replace(/log\(/g, "Math.log10(");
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
        const result = Function("factorial, sinDeg, cosDeg, tanDeg", 
          "return " + parseExpression(string)
        )(factorial, sinDeg, cosDeg, tanDeg);

        input.value = result;
        string = result.toString(); // store result for chaining
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    // Clear
    else if (button.classList.contains('bg-red')) {
      string = "";
      input.value = "";
    } 
    // Memory buttons
    else if (button.classList.contains('memory')) {
      try {
        let val = string ? Function("factorial, sinDeg, cosDeg, tanDeg", 
          "return " + parseExpression(string)
        )(factorial, sinDeg, cosDeg, tanDeg) : 0;

        if (value === "M+") memory += Number(val);
        else if (value === "M-") memory -= Number(val);
        else if (value === "MR") {
          input.value = memory;
          string = memory.toString();
        } 
        else if (value === "MC") memory = 0;
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    // Scientific functions
    else if (button.classList.contains('func')) {
      if (input.value === "Error") { input.value = ""; string = ""; }
      string += scientificMap[value] || "";
      input.value = string;
    } 
    // Numbers / operators
    else {
      if (input.value === "Error") { input.value = ""; string = ""; }
      string += value;
      input.value = string;
    }
  });
});
