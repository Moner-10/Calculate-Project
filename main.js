// let display = "0";
// let previousValue = null;
// let operation = null;
// let waitingForNewValue = false;

// const displayElement = document.getElementById("display");

// function updateDisplay() {
//   displayElement.value = display;
// }

// function inputNumber(num) {
//   if (waitingForNewValue) {
//     display = num;
//     waitingForNewValue = false;
//   } else {
//     display = display === "0" ? num : display + num;
//   }
//   updateDisplay();
// }

// function inputDecimal() {
//   if (waitingForNewValue) {
//     display = "0.";
//     waitingForNewValue = false;
//   } else if (display.indexOf(".") === -1) {
//     display = display + ".";
//   }
//   updateDisplay();
// }

// function clearCalculator() {
//   display = "0";
//   previousValue = null;
//   operation = null;
//   waitingForNewValue = false;
//   updateDisplay();
// }

// function performOperation(nextOperation) {
//   const inputValue = parseFloat(display);

//   if (previousValue === null) {
//     previousValue = inputValue;
//   } else if (operation) {
//     const currentValue = previousValue || 0;
//     const newValue = calculate(currentValue, inputValue, operation);

//     display = String(newValue);
//     previousValue = newValue;
//   }

//   waitingForNewValue = true;
//   operation = nextOperation;
//   updateDisplay();
// }

// function calculate(firstValue, secondValue, operation) {
//   switch (operation) {
//     case "+":
//       return firstValue + secondValue;
//     case "-":
//       return firstValue - secondValue;
//     case "×":
//       return firstValue * secondValue;
//     case "÷":
//       return firstValue / secondValue;
//     default:
//       return secondValue;
//   }
// }

// function performCalculation() {
//   const inputValue = parseFloat(display);

//   if (previousValue !== null && operation) {
//     const newValue = calculate(previousValue, inputValue, operation);

//     display = String(newValue);
//     previousValue = null;
//     operation = null;
//     waitingForNewValue = true;
//     updateDisplay();
//   }
// }


let display = document.getElementById("display"); 
let deleteLastNum = document.getElementById('deleteLastNum')

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
    deleteLastNum.style.display = 'block';
}

// Calculate the result ( = )
function calculate(){
    try{
        display.value = eval(display.value);
        deleteLastNum.style.display = 'none';
    }
    catch(error){
        display.value = 'Error';
    }
}

function deleteLastChar(){
    display.value = display.value.slice(0,-1);
}






