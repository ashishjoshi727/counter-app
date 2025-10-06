// function printNumbers(n,callback){
//   console.log("series is");
//   let i=1;

//   function printnext(){
//   console.log(i)
//     i++;
  
//   if(i<=n){
//     setTimeout(() => {
//       printnext()
//     },1000); 
//   }else{
//     callback();
//   }
// }

// printnext();
// }
// function callback(){
//   console.log("done")
// }
// printNumbers(9,callback);

//dtabase question
function getuser(id, callback){
console.log("fetching user with id")
}
setTimeout(() => {
  const user={
    id:id,
    name:"rahul",
    email:"rahul@example.com"
  };callback(user)
}, 2000);

getuser(1,(user)=>{
  console.log("user fetched",user)
})