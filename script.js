// Globals
let operand1 = "";
let operand2 = "";
let operation = "";
let setFirst = true;
let showsResult = false;
let startSecond = false;

let display = document.getElementById("display");

// Basic arithmetic functions
function add(op1, op2){
    return Math.round((op1+op2)*100)/100;
}

function subtract(op1, op2){
    return Math.round((op1-op2)*100)/100;
}

function multiply(op1, op2){
    return Math.round((op1*op2)*100)/100;
}

function divide(op1, op2){
    if(op2===0)
        return "ERROR";
    else
        return Math.round((op1/op2)*100)/100;
}

// Calculator functions
function operate(){
    if (display.textContent !== "" && !startSecond)
        operand2 = Number(display.textContent);
    if (operand1 !== "" && operand2 !== "" && operation !== ""){
        switch (operation){
            case "+":
                display.textContent = add(operand1, operand2);
                break;
            case "-":
                display.textContent = subtract(operand1, operand2);
                break;
            case "*":
                display.textContent = multiply(operand1, operand2);
                break;
            case "/":
                display.textContent = divide(operand1, operand2);
                break;
        }
        operand2 = "";
        operand1 = display.textContent==="ERROR" ? "" : Number(display.textContent);
        operation = "";
        setFirst = display.textContent==="ERROR" ? true : false;
        showsResult = display.textContent==="ERROR" ? false : true;
    }
}

function clearDisplay(){
    // reset everything
    display.textContent = "";
    setFirst = true;
    showsResult = false;
    startSecond = false;
    operand1 = "";
    operand2 = "";
    operation = "";
}

function appendDisplay(str){
    // append input to display but not to result
    if(startSecond){
        display.textContent = str;
        startSecond = false;
    }
    else if (showsResult || display.textContent === "0" || display.textContent === "" || display.textContent === "ERROR" || display.textContent === NaN){
        clearDisplay();
        display.textContent = str;
    }
    else
        display.textContent += str;
}

function toggleSign(){
    // change +/-, but only if numbers are displayed
    if (display.textContent.length > 0 && display.textContent !=="ERROR"){
        if (display.textContent.at(0)==="-")
            display.textContent = display.textContent.split('').slice(1).join('');
        else
            display.textContent = "-" +display.textContent;
    }
}

function setOperation(str){
    // add operation and switch to second operand
    if (operation!=="" && display.textContent.length > 0 && !startSecond){
        operate();
    }
    if (display.textContent === "ERROR" || display.textContent.length === 0 || display.textContent === NaN){
        return;
    }
    if (setFirst || showsResult){
        operation = str;
        if (setFirst)
            operand1 = Number(display.textContent);
        setFirst = false;
        showsResult = false;
        startSecond = true;
    }
}

function dot(){
    // make number fractional
    if (showsResult)
        return;
    if (display.textContent === ""){
        display.textContent = "0.";
    }
    else if(display.textContent.indexOf(".") === -1){
        display.textContent += ".";
    }
}

function del(){
    // remove last input
    if (!showsResult && display.textContent.length > 0){
        display.textContent = display.textContent.split('').slice(0, display.textContent.length-1).join('');
    }
}

// Keyboard support
document.addEventListener("keydown", function (event) {
    console.log(event.key);
    switch (event.key){
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
        case "0":
            appendDisplay(event.key);
            break;
        case "+":
        case "-":
        case "*":
        case "/":
            setOperation(event.key);
            break;
        case ".":
        case ",":
            dot();
            break;
        case "Backspace":
            del();
            break;
        case "Delete":
            clearDisplay();
            break;
        case "Enter":
        case "=":
            operate();
            break;
        
    }
});