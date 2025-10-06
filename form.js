  function validateform(){
    let name=document.forms["myform"]["name"].value;
    let email=document.forms["myform"]["email"].value;
    let password=document.forms["myform"]["password"].value;
    let emailpattern= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordpattern= /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    let age=document.forms["myform"]["age"].value;
    let PhoneNumber=document.forms["myform"]["PhoneNumber"].value;
let ConfirmPassword=document.forms["myform"]["ConfirmPassword"].value;

  if(name===""){
  alert("name must be filled out");
  return false;
  }
  if(email===""||!emailpattern.test(email)){
  alert("please enter a valid email address");
  return false;
  }
  if(password.length<6||passwordpattern.test(password)){
    alert("enter a valid password")
    return false;
  }
  
if(age<18 && ){
  alert("enter a valid age age above 18 years and less than 100 years");
  return false;

}
if(PhoneNumber.length!==10){
alert("enter a valid phone number")
return false;
}
if(password!==ConfirmPassword){
alert("pasword dosent match")
return false;
}

  

  let formdata={
name:name,
email:email,
PhoneNumber:PhoneNumber,
age:age


  };

  localStorage.setItem('displayFormData',JSON.stringify(formdata));
  alert("form data saved sucessfully");
  form.reset();
  return false;
  }