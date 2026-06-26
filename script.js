let expression = "";

const expressionDisplay =
document.getElementById("expression");

const resultDisplay =
document.getElementById("result");

function appendValue(value){

expression += value;

expressionDisplay.textContent =
expression;
}

function clearDisplay(){

expression = "";

expressionDisplay.textContent = "";

resultDisplay.textContent = "0";
}

function deleteLast(){

expression = expression.slice(0,-1);

expressionDisplay.textContent =
expression;
}

function calculate(){

try{

const answer = eval(expression);

resultDisplay.textContent = answer;

}
catch{

resultDisplay.textContent = "Error";
}
}