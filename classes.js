// const student = {
//     fullNmae : "vishakha",
//     marks:94.4,
//     printMarks: function(){
//         console.log("marks =", this.marks);
//     },  
// };


// const employee = {
//     calcTax(){
//         console.log("tax rate is 10%");
//     },
// // we write 2 types frist function and second without function.
//     calcTax2 : function(){
//         console.log("tax rate is 10%");
        
//     }
// };

// const karanArjun = {
//     salary: 2000,
//  };

//  karanArjun.__proto__= employee;






 //! CLASSES IN JAVASCRIPT.

// class ToyotaCar{
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
//     // ye fir or isme or kuch likh skte hai 
//     setBrand(brand){
//         this.brandName = brand;
//     }

// }

// let fortuner = new ToyotaCar();   // or we can write this types
// fortuner.setBrand("fortuner");
// let lexus = new ToyotaCar();


// //! CONSTRUCTOR()METHOD IS:-



// //!INHERITANCE IN JS:-

// // class Parson {
// //    eat(){
// //     console.log("eat");
    
// //    }
// //    sleep(){
// //     console.log("sleep");
    
// //    }
    
// // }
// // class Engineer extends Parson{
// //     work(){
// //         console.log("solving problem, build something");
        
// //     }
// // }
// // let shardhaObj = new Engineer();


// //! SUPAR KEYWORD 

// class Parson {
//     constructor(){
//         console.log("enter parent constructor");
        
//         this.species = "homo sapiens";
//     }

//    eat(){
//     console.log("eat");
    
//    }
    
// }
// class Engineer extends Parson{
//     constructor(branch){
//           console.log("enter child constructor");
//         super();    // to invoke parent class constructor
//         this.branch = branch;
//           console.log("exit child constructor");
//     }
//     work(){
//         console.log("solving problem, build something");
        
//     }
// }
// let shardhaObj = new Engineer("chemical engg");










// Practice
let DATA = "secret information";
class User{
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    viewData(){
        console.log("data = ", DATA);
    }
}

class Admin extends User{
    constructor(name, email){
        super(name, email);
    }
    editData(){
        DATA = "some new value";
    }
}
// yha par hum alg alg ke user likh sakye hai 
let student1 = new User("saradha", "vishu@gmail.com");
let student2 = new User("aman", "aman@gmail.com");

let admin1 = new Admin("admin", "admin@college.com");