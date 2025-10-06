function inc(){
  let valueelemnt=document.getElementById('value')
  value2=parseInt(valueelemnt.innerText)
  value2++;
  valueelemnt.innerText=value2;
}

function dec(){
  let valueelemnt=document.getElementById('value')
  value2=parseInt(valueelemnt.innerText)
  value2--;
  valueelemnt.innerText=value2;
}