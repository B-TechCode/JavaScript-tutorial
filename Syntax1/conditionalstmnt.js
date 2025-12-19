//Conditional Statement(if)

console.log("before my if staytement");

let age =32;

if (age >= 18){
    console.log("You are eligible for vote:");
}
console.log("After my if statement");

if(age < 20){
    console.log("you are not eligible for vote:");
}

// Practise Question (Create a traffic light system that shows what to do based on color.)

let color = "yellow";

if (color === "red") {
    console.log("Stop");
} else if (color === "yellow") {
    console.log("Slow Down");
} else if (color === "green") {
    console.log("Go");
} else {
    console.log("Invalid color");
}

//practise Qn(Create a system to calculaTE POPCORN PRICES BASED ON THE SIZE CUSTOMER ASKED FOR;)

let size = 'L';

if (size === 'XL'){
    console.log(250);
}else if(size === 'L'){
    console.log(200);
}else if(size === 'M'){
    console.log(100);
}else{
    console.log(50);
}


//practise Qn(A "good strinhg" is a string that starts with the letter 'a' has a length>3. write a program to find if a string is good or noppt.)

let str = "apple";

if(str[0] === "a" && str.length>3){
    console.log("good string");
}else{
    console.log("not a good string");
}


//Alert && Prompt
// alert("Something is Wrong!"); //it will show on pop-up something is wrong
// console.error("This is an Error Msg"); //it will show Error and line No.


//Prompt

prompt("enter your name: ");

let firstName = prompt("enter nyour name: ");
console.log(firstName);