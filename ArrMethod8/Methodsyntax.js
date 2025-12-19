//ForEach Method

let arr = [1,2,3,4,5];

let print = function print(el){
    console.log(el)
};

arr.forEach(print);  

//Map & Filter Method

let num =[1,2,3,4];
let double = num.map((el) => {
    return el * el;
})

//Filter Method

let nums =[2,4,1,5,6,2,7,8,9];
let ans = nums.filter((el) =>{

    let even = nums.filter(   (num) => (num % 2 == 0));

});

//Every Method
let even = nums.filter(   (num) => (num % 2 == 0)); //true

//Reduce Method (reduce the arr to a single value)
[1,2,3,4].reduce ((res, el) => (res+el) );  // 10

// Finding Maximum in an Array

let nums1 = [2, 3, 4, 5, 3, 4, 7, 8, 1, 2];

let result = nums1.reduce((max, el) => {
    if (el > max) {
        return el;
    } else {
        return max;
    }
});

console.log(result); // Output: 8

// Qn: Check all the numbers in our array are multiple of 10 or not

let nums2 = [10, 20, 30, 40];
let ans1 = nums2.every((el) => el % 10 == 0);
console.log(ans1); // Output: true


//Default parameter

function sum(a,b=2){
    return a+b;
}


//Spread Method

let arr4 = [1,2,3,4,5,];
Math.min(...arr4);   // 1
console.log(...arr4); //1 2 3 4 5


//Spread with Array Literals

let arr5 =[1,2,3,4,5];

let newArr = [...arr];


//Example

let chars = [..."hello"]; // 'h' ,' e', 'l', 'l' ,'o'

//Spread with Object Literal

let data ={
    email: "aakash@gmail.com",
    password: "abcd",
};

let dataCopy = { ...data, id: 123};



//Rest Method

function sum4(...args){
    for(let i=0; i<args.length; i++){
        console.log("you gave us", args[i]);
    }
}

//Destructing Method

let names =["tony", "bruce", "peter","steve"];
let winner =names[0];
let runnerup =names[1];
let secondRunnerup =names[2];

//Destructing Object Method

const student1 ={
    name: "Aakash",
    age: 23,
    class: 9,
    subject: ["hindi", "english", "math","science"],
    username: "karan@123",
    password: "abcd"
};

let {username, password} = student1;
 