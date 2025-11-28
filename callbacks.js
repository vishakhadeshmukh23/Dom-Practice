//! CALLBACK FUNCTION IN JAVASCRIPT

// function greet(name){
//     console.log("Hello " + name);
// }
// function processUserInput(callback){
//     let name = "Vishakha Deshmukh";
//     callback(name);
// }
// processUserInput(greet);                           // here is you don't write callback so it will be give ReferenceError: callback is not defined.


// Case 1: If you don’t include callback as a parameter
// function processUserInput() {
//     let name = "Vishakha";
//     callback(name);  // ❌ callback is not defined
// }

// processUserInput();



// Case 2: If you include callback but don’t pass anything
// function processUserInput(callback) {
//     let name = "Vishakha";
//     callback(name);
// }

// processUserInput(); // nothing passed

// function sum(a, b){
//     console.log(a + b);   
// }
// function calculator(a, b, sumCallback){
//     sumCallback(a, b);
// }
// calculator(1, 2, sum);


// ! SYNCHRONOUS :- synchronous means the code runs in a particular sequence of instruction given in the program. Each instruction wais for the previous instruction to complete its execution.
// console.log("one");
// console.log("two");
// console.log("three");

//! PROMISE :-
// let promise = new Promise((resolve, reject)=>{
//     console.log("I am a promise");
//     resolve("success");   // ye hame koi problem ko resolve karna hai to
//     // reject("some error"); // agar hume koi chij reject karna hai to .
// });
  

// function getData(dateId, getNextData){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data", dateId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
            
//         }, 5000);
//     });
// };   // ye to ho gya api kaise promise karti hai par ab hum kaise kre jb hmare paas promise aa jaye to dekho niche.



// const getPromise = ()=>{
//     return new Promise((resolve, reject)=>{
//         console.log("I am a promise");
//         // resolve("success");
//         reject("error");        //  agar hum reject likho to niche hume catch lgana pdega.
//     });
// };
// let promise = getPromise();
// promise.then(()=>{   //! res           // agar hum niche or upar vale perenthethes me RES AND ERR likhe to fir print karne ke baad me error dikhayega.
//     console.log("promise fulfilled");  //! ,res   likhna hoga 
// });

// promise.catch(()=>{   //!err
//     console.log("Rejected");  // ! ,err
    
// });





//! promise chain:-

// function getData(dateId, getNextData){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data", dateId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
            
//         }, 5000);
//     });
// }; 
// //promise chain se krte hai
// let p1 = getData(1);
// p1.then((res)=>{
//     console.log(res);
    
// });

// // CALLBACK HELL SE
// getData(1, ()=>{
//     console.log("getting data2 ...");
//     getData(2, ()=>{
//         console.log("getting data3...");
//         getData(3, ()=>{
//             console.log("getting data4...");
//             getData(4);
//         });
//     });
// });



//uske jaise hi  par data more lene ke liye
// function getData(dateId){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data", dateId);
//             resolve("success");
           
            
//         }, 5000);
//     });
// }; 

//promise chain se krte hai

// getData(1).then((res)=>{
//     console.log(res);
//     getData(2).then((res)=>{
//         console.log(res);
//     });
// });


// ya fir yaise 
// getData(1)
//  .then((res)=>{
//     return getData(2);
//  })
//  .then((res)=>{
//     console.log(res);
//  });




//! ASYNC-AWAIT
//Async function always returns a promise.
// async function myFunc(){...}
// await pauses the ececution of its surrounding async function untill the promise is settled.

// function api(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("weather data");
//             resolve(200);
//         }, 2000);
//     });
// }

// async function getAllData(){
//     await getData(1);
//     await getData(2);
//     await getData(3);
// }




for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1);
}

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1);
}
