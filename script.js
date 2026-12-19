// Globals
let operand1;
let operand2;
let operation;

// Basic arithmetic functions
function add(op1, op2){
    return op1+op2;
}

function subtract(op1, op2){
    return op1-op2;
}

function multiply(op1, op2){
    return op1*op2;
}

function divide(op1, op2){
    if(op2===0)
        return "ERROR";
    else
        return op1/op2;
}

// Calculator functions
function operate(operator, op1, op2){
    switch (operator){
        case "+":
            return add(op1, op2);
        case "-":
            return subtract(op1, op2);
        case "*":
            return multiply(op1, op2);
        case "/":
            return divide(op1, op2);
    }
}
