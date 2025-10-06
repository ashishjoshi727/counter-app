
// function addtask(){
//    let taskInput= document.getElementById("task")
//    let tasktext=taskInput.value
// let li=document.createElement('li');
// li.textContent=tasktext
// let ul=document.getElementById("tasklist");
// ul.appendChild(li);
// taskInput.value="";
// li.addEventListener("dblclick",()=>li.remove())
// }

function addtask(){
  let taskInput=document.getElementById("task")
  tasktext=taskInput.value;
  let li=document.createElement("li");
  li.textContent=tasktext
  let ul=document.getElementById("tasklist")
  ul.appendChild(li)
  taskInput.value="";
  li.addEventListener("dblclick",
    ()=>li.remove()
  )

}