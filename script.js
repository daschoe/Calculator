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