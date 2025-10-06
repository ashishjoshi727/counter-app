function answer(){
  const a=parseInt(document.getElementById('first').value);
  const b=parseInt(document.getElementById('second').value);
  const c=parseInt(document.getElementById('third').value);

  if(a>b && a>c){
     document.getElementById('result').value=a+" is greatest";
  }
  else if(b>a && b>c){
    document.getElementById('result').value=b+" is greatest";
  }
  else if(c>a && c>b){
    document.getElementById('result').value=c+" is greatest";
  }
  else if(a==b || a==c){
    document.getElementById('result').value=c+" is greatest";
  }
   else if (a === b && b === c) {
    result = "All numbers are equal";
  }
  else if (a === b && a > c) {
    result =  document.getElementById('result').value=a+"and "+b" are greatest"; 
  }
  else if (a === c && a > b) {
    result =  document.getElementById('result').value=a+"and "+c" are greatest"; 
  }
  }
  else if (b === c && b > a) {
    result =  document.getElementById('result').value=b+"and "+c" is greatest"; 
  }
  }
  else{
    document.getElementById('result').value="invalid";
  }
}