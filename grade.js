function submit(){
  let hin=parseInt(document.getElementById('hindi').value);
  let eng=parseInt(document.getElementById('english').value);
  let mat=parseInt(document.getElementById('maths').value);
  let sci=parseInt(document.getElementById('science').value);
  let ger=parseInt(document.getElementById('german').value);
  let total=hin+eng+mat+sci+ger
  let percentage = (total / 500) * 100;

document.getElementById('total-marks').value=total+' Out of 500';
document.getElementById('percentage').value = percentage.toFixed(2) + "%";

const resultField = document.getElementById('result-status');

let failedSubjects="";


 if (hin < 33 ){
   failedSubjects=failedSubjects+"hindi, "
  }
   if (eng < 33 ){
    failedSubjects=failedSubjects+"english, "
  }
   if (mat < 33 ){
    failedSubjects=failedSubjects+"maths, "
  }
   if (sci < 33 ){
    failedSubjects=failedSubjects+"science, "
  }
   if (ger < 33 ){
    failedSubjects=failedSubjects+"german, "
  }

if(hin==" "||eng==" "||mat==" "||sci==" "||ger==" "){
resultField.value="please enter marks in all subjects";
}
else if (failedSubjects === "") {
    resultField.value = "Pass in all subjects";
    resultField.style.color = "green";
} else {
    
   
    resultField.value = "Fail in " + failedSubjects;
    resultField.style.color = "red";
}

let gradeField = document.getElementById('grade');
  let grade = "";

  if (percentage >= 90) {
    grade = "A+  Excellent";
  } else if (percentage >= 80) {
    grade = "A  Good";
  } else if (percentage >= 70) {
    grade = "B You Can Do It";
  } else if (percentage >= 60) {
    grade = "C Need Improvemnt ";
  } else if (percentage >= 50) {
    grade = "D Work Hard";
  } else {
    grade = "F ";
  }

  gradeField.value = grade;
}



