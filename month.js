// function find(){
//   let a=parseInt(document.getElementById('first').value);
//   if (a===1){
//     document.getElementById('result').value='30 January';
//   }
// else if(a===2){
//    document.getElementById('result').value=29+' Febuary';
// }
// else if(a===3){
//    document.getElementById('result').value=31+' March';
// }
// else if(a===4){
//    document.getElementById('result').value=30+' April';
// }
// else if(a===5){
//    document.getElementById('result').value=31+' May';
// }
// else if(a===6){
//    document.getElementById('result').value=30+' June';
// }
// else if(a===7){
//    document.getElementById('result').value=31+' July';
// }
// else if(a===8){
//    document.getElementById('result').value=31+' August';
// }
// else if(a===9){
//    document.getElementById('result').value=30+' September';
// }
// else if(a===10){
//    document.getElementById('result').value=31+' October';
// }
// else if(a===11){
//    document.getElementById('result').value=30+' November';
// }
// else if(a===12){
//    document.getElementById('result').value=31+' December';
// }
// else{
//    document.getElementById('result').value=' Invalid output';
// }
// }

function find() {
  const months = [
    '', 
    '31 January', '29 February', '31 March', '30 April',
    '31 May', '30 June', '31 July', '31 August',
    '30 September', '31 October', '30 November', '31 December'
  ];

  let a = parseInt(document.getElementById('first').value);

  if (a >= 1 && a <= 12) {
    document.getElementById('result').value = months[a];
  } else {
    document.getElementById('result').value = 'Invalid input';
  }
}
