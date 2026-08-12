let screen = document.querySelector(".calculator-container");
let clearBtn = document.querySelector("#clear-btn");
let dltBtn = document.querySelector("#dlt-btn");
let buttons = document.querySelectorAll(".grid-container button");
let multiply = document.querySelector(".grid-container:nth-child(8)");
let minus = document.querySelector(".grid-container:nth-child(12)");
let add = document.querySelector(".grid-container:nth-child(16)");
let decimal = document.querySelector(".grid-container:nth-child(13)");
let equal = document.querySelector(".grid-container:nth-child(15)");
let currentInput = "";
let operators = ["+","-","*","÷"];
//clicking the buttons

buttons.forEach((button)=>{
button.addEventListener("click",(e)=>{
     if(e.target.innerHTML == "="){
        currentInput = currentInput.replace("÷","/");
        // currentInput = String(eval(currentInput));
        // screen.innerHTML = currentInput;
        currentInput = String(calculate(currentInput));
        screen.innerHTML = `<span>${currentInput}</span>`;

     }
    else if(operators.includes(e.target.innerHTML)){
        let lastChar = currentInput.slice(-1);
        if(operators.includes(lastChar)){
            currentInput = currentInput.slice(0,-1) + e.target.innerHTML; 
        }
        else{
            currentInput += e.target.innerHTML;
        }
   screen.innerHTML =`<span>${currentInput}</span>`;
    
    }

    
     else{
         currentInput += e.target.innerHTML;
     screen.innerHTML = `<span>${currentInput}</span>`;
     }
    
})
});

//clearButton
clearBtn.addEventListener("click",()=>{
    currentInput=""
 screen.innerHTML = ""
}
);

// //deleteButton
dltBtn.addEventListener("click",()=>{
    currentInput = currentInput.slice(0,-1);
    screen.innerHTML= `<span>${currentInput}</span>`;
})


function calculate(expression) {
  // Step 1: Tokenize
  let tokens = [];
  let num = "";
  for (let ch of expression) {
    if (!isNaN(ch) || ch === ".") {
      num += ch; // build number
    } else {
      if (num) {
        tokens.push(parseFloat(num));
        num = "";
      }
      tokens.push(ch); // operator
    }
  }
  if (num) tokens.push(parseFloat(num));

  // Step 2: Define precedence
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2 };

  // Step 3: Shunting Yard → convert to postfix
  let output = [];
  let operators = [];

  for (let token of tokens) {
    if (typeof token === "number") {
      output.push(token);
    } else {
      while (
        operators.length &&
        precedence[operators[operators.length - 1]] >= precedence[token]
      ) {
        output.push(operators.pop());
      }
      operators.push(token);
    }
  }
  while (operators.length) {
    output.push(operators.pop());
  }

  // Step 4: Evaluate postfix
  let stack = [];
  for (let token of output) {
    if (typeof token === "number") {
      stack.push(token);
    } else {
      let b = stack.pop();
      let a = stack.pop();
      switch (token) {
        case "+": stack.push(a + b); break;
        case "-": stack.push(a - b); break;
        case "*": stack.push(a * b); break;
        case "/": stack.push(a / b); break;
      }
    }
  }

  return stack[0];
}

//keyboard

document.addEventListener("keydown",(e)=>{
    const key = e.key;
    if(!isNaN(key) && key !== " " || key == "."){
         currentInput += key;
     screen.innerHTML = `<span>${currentInput}</span>`;
    }
    if(operators.includes(key)){
        let lastChar = currentInput.slice(-1);
        if(operators.includes(lastChar)){
            currentInput = currentInput.slice(0,-1) + key; 
        }
        else{
            currentInput += key;
        }
   screen.innerHTML =`<span>${currentInput}</span>`;
    }

    if(key == "Enter" || key == "="){
        e.preventDefault();
        currentInput = currentInput.replace("÷","/");
        // currentInput = String(eval(currentInput));
        // screen.innerHTML = currentInput;
        currentInput = String(calculate(currentInput));
        screen.innerHTML = `<span>${currentInput}</span>`;
    }

    if(key=="Backspace"){
        e.preventDefault();
         currentInput = currentInput.slice(0,-1);
    screen.innerHTML= `<span>${currentInput}</span>`;
    }

})


