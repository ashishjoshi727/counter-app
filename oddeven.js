function check(){
  const a = document.getElementById('first').value;
  if(a%2==0){
    document.getElementById('result').innerHTML="correct";
    result.style.color='green';
  }
  else{
    
    document.getElementById('result').innerHTML="incorrect";
    result.style.color='red'; 
  }

}
