function add(){
  let a=parseInt(document.getElementById('first').value);
  let b=parseInt(document.getElementById('Second').value);
  var result1=a+b;
  document.getElementById('result').value=result1;
}

function subtract(){
  let a=parseInt(document.getElementById('first').value);
  let b=parseInt(document.getElementById('Second').value);
  var result1=a-b;
  document.getElementById('result').value=result1;
}

function multiply(){
  let a=parseInt(document.getElementById('first').value);
  let b=parseInt(document.getElementById('Second').value);
  var result1=a*b;
  document.getElementById('result').value=result1;
}


function divide(){
  let a=parseInt(document.getElementById('first').value);
  let b=parseInt(document.getElementById('Second').value);
  var result1=a/b;
  document.getElementById('result').value=result1;
}

function modulo(){
  let a=parseInt(document.getElementById('first').value);
  let b=parseInt(document.getElementById('Second').value);
  var result1=a%b;
  document.getElementById('result').value=result1;
}