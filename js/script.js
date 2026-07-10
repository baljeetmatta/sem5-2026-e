

// console.log("Before...")
// setInterval(callback,0);
// console.log("After...")
// // let callback=()=>{
// //     console.log("Callback done");
// // }

// function callback()
// {
//     console.log("called...")
// }
const counter=document.querySelector("#counter");
const startBtn=document.querySelector("#startBtn");
const stopBtn=document.querySelector("#stopBtn");
let count=0;
let intervalID=-1;
let isStated=false;
//Actions
startBtn.addEventListener("click",()=>{
   // clearInterval(intervalID);

   if(isStated)
    return;

  intervalID=  setInterval(()=>{
        counter.innerHTML=count++;


    },500)
    isStated=true;
})

stopBtn.addEventListener("click",()=>{
    clearInterval(intervalID);
    isStated=false;


})
// let number=16;
// const evenPromise=new Promise((resolve,reject)=>{

//     setTimeout(()=>{
//         if(number%2==0)
//             resolve({data:number,msg:'test'});
//         else
//          reject();

//     },400);

        
// })

// console.log(evenPromise);
// evenPromise.then((data)=>{
//     console.log("its an even",data)

// }).catch(()=>{

//     console.log("its not an even")
// })

const promiseOne=new Promise((resolve,reject)=>{
    setTimeout(() => {
         reject();
    }, 400);
   

})
const promiseTwo=new Promise((resolve,reject)=>{
    setTimeout(() => {
         resolve();
    }, 500);
    
})

Promise.race([promiseOne,promiseTwo]).then((response)=>{

   console.log("One is resolved")

}).catch(()=>{
    console.log("issue");

})