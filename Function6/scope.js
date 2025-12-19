// //There are Thre Types of Scope(Function, Block, Lexical)

// //1)Function 
// let sum =54; //Global Scope
// function calSum(a, b){
//     let sum = a+b;      //Function Scope
//     console.log(sum);
// }
// calSum(1,2);


// //2)Block
// for(let i=1; i<=5; i++){
//     console.log(i); //Block Scope
// }
// console.log(i);



// let age=25;
// if(age >= 18){
//     let str = "adult";
//     console.log(str);   //Block Scope(we have to console inside the block)
// }

// //3) Lexical
// function outerFunc(){
//     let x =5;
//     let y =6;

//     function innerFunc(){
//         console.log(x);
//         console.log(y);
//     }
//     innerFunc();
// }
// //What will be the output

// let greet = "hello"; //global scope

// function changeGreet(){
//     let greet = "namaste"; //block scope
//     console.log(greet);   

//     function innerGreet(){
//         console.log(greet);//lexical scope
//     }
// }

// console.log(greet);
// changeGreet();