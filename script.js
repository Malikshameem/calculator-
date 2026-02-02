const buttonsContainer = document.querySelector('.buttons');
const result = document.querySelector('#result');

let currentOperator = null;
// console.log(currentOperator)
// 
buttonsContainer.addEventListener('click', function (e) {
  if (e.target.tagName !== 'BUTTON') return;


  const value = e.target.getAttribute('data-op');
  
  const num1 = document.querySelector('#num1');
  const num2 = document.querySelector('#num2');

  const num1Val = Number(num1.value);
  const num2Val = Number(num2.value);

  // Store operator when clicked
  if (value !== '=') {
    currentOperator = value;
    return;
  }

// Output..
  let output;

  switch (currentOperator) {
    case '+':
      output = num1Val + num2Val;
      break;
    case '-':
      output = num1Val - num2Val;
      break;
    case '*':
      output = num1Val * num2Val;
      break;
    case '/':
      output = num2Val !== 0 ? num1Val / num2Val : 'Cannot divide by 0';
      break;
    default:
      output = 'Select an operator';
  }

  result.innerText = `Result: ${output}`;
});
