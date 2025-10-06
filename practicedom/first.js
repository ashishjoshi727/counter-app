// toggle= false;
// function change(){
//   let change=document.getElementById('heading')
//   if(toggle==false){

//   document.body.style.backgroundColor="black"
  
//   change.innerText="hello heading is changed"
// }
//   else{
//     document.body.style.backgroundColor="tomato"
//     change.innerText="this is the first heading"
//   }
//   toggle=!toggle;
// }


// function second(){
// let change= document.getElementById("input").value
// let para2 = document.getElementById("para")
// para2.innerText=change;
// }

function second(){

let para2 = document.getElementById("image")
para2.src="";
}

toggle= false;
function second(){
   const img = document.getElementById("image");
  if (!toggle) {
    img.src = "https://images.unsplash.com/photo-1672710509828-c971003d3533?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=Mnw0MDM3NDd8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NzQ5MzI4OTM&ixlib=rb-4.0.3&q=80&w=400";
  } else {
    img.src = "https://images.unsplash.com/photo-1494790108377-39b5b5b7b5c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=Mnw0MDM3NDd8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NzQ5MzI4OTM&ixlib=rb-4.0.3&q=80&w=400";
  }
  toggle = !toggle;
}