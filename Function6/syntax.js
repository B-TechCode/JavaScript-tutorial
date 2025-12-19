function hello(){
    console.log("hello");
}

hello();

function printName(){
    console.log("TechNova");
    console.log("Swing");
}
//Calling the function
printName();


function print1to5(){
    for(let i=0; i<=5; i++){
        console.log(i);
    }
}
//calling the function
print1to5();


//Function with parameter 

function  add(a,b){
    return a + b;
}
let result = add(5,3);
console.log(result);

//Qn: Create a function to roll a dice and always display the value of the code(1 to 6).

function rolldice(){
    let rand = Math.floor(Math.random()*6) + 1;
    console.log(rand);
}
rolldice(); 

//Qn Create a function that givess us the average of 3 numbers.

function calAvg(a,b,c){
    avg = ((a+b+c)/3);
    console.log(avg);
}

calAvg(2, 4, 6);

//Qn Create a Function that printa the multiplication  table of a number.

function printTable(n){
    for(let i=n; i<=n*10; i+=n){
        console.log(i);
    }
}
printTable(2);



//Qn return the sum of number from 1 to n

function getSum(n){
    let sum = 0;

for(let i =0; i<=n; i++){
    sum += i;
}

return sum;

}

 // Qn: Return the concatenation of all strings in an Array

let str = ["hi", "hello", "bye", "!"];

function concat(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        result += str[i];
    }
    return result;
}

// Call the function
console.log(concat(str)); // Output: "hihellobye!"
