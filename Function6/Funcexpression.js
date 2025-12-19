//Function Expression

// let name ="Aakash";
// let sum = function(a,b){
//     return a+b;
// }

// let hello = function(){
//     console.log("hello");

// }

// Higher Order Function

function multipleGreet(func, count) {
    for (let i = 1; i <= count; i++) {
        func();
    }
}

let greet = function() {
    console.log("hello");
}

multipleGreet(greet, 2);



// Higher Order Function
function oddOrEvenFactory(request) {
    if (request == "odd") {
        return function(n) {
            console.log(!(n % 2 == 0));
        }
    } else if (request == "even") {
        return function(n) {
            console.log(n % 2 == 0);
        }
    } else {
        console.log("wrong request");
    }
}

let request = "odd"; // or "even"

