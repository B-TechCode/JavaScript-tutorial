// let student3 ={
//     name: "Raghu",
//     marks: 94.4
// };

//Conversion in GetValue(js automatically convert object key to string)
// const obj = {
//     1: "a",
//     2: "b",
//     true: "c",
//     null: "d",
//     undefined: "e"
// };

//Nested object
// const classInfo = {
//   aman: {
//     grade: "A+",
//     city: "Delhi"
//   },
//   shradha: {
//     grade: "A",
//     city: "Pune"
//   },
//   karan: {
//     grade: "O",
//     city: "Mumbai"
//   }
// };


/* Qn Guessing Game:-- User enter a max number & then tries to guesss a random generated number
between 1 to max.
*/

 const max=prompt("Enter the max number");
console.log(max);

const random = Math.floor(Math.random() *max) + 1;


let guess = prompt("guess the number");

while(true){
    if(guess == "quit"){
        console.log("user quit");

        break;
    }

    if(guess == random){
        console.log("You are right congrats!!");
        break;
    }else{
        guess = prompt("your guess was wrong, please try again");


    }

}
