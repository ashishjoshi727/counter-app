// function getData(dataid,getNextData){
 

// setTimeout(()=>{
// console.log("data",dataid);
// if(getNextData){
//   getNextData();
// }},2000)
// }


// getData(1,()=>{
//   getData(2 ,()=>{
//     getData(3)
//   })
// })

// const getpromise=()=>{ 
//   return new Promise((resolve,reject)=>{
//   console.log("iam a promise");
//   reject("error")
// });
// };
// let promise = getpromise();
// promise.then(()=>{
// console.log("promise fullfilled")
// })

// promise.catch(()=>{
//   console.log("rejected")
// })

function asyncFunc1(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      console.log("some dta 1");
      resolve("sucess");
    },4000);
  });
}
function asyncFunc2(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      console.log("some dta 2");
      resolve("sucess");
    },4000);
  });
}

console.log('fetching data 1')
let p1=asyncFunc1();
p1.then((res)=>{
  console.log(res);
  console.log("fetching dat 2...")
let p2= asyncFunc2();
p2.then((res)=>{});
});


