//Call Stack

// function one(){
//     return 1;
// }
// function two(){
//     return one() + one();
// }

// function three(){
//     let ans = two() + one();
//     console.log(ans);
// }

// three();  //o/p--3



//Callback hell

// h1= document.querySelector("h1");
// function changeColor(color , delay, nextColorChange){
//     setTimeout(() => {
//         h1.style.color = color;
//         if(nextColorChange) nextColorChange();
//     }, delay);
// }

// changeColor("red", 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("blue", 1000);
//     });
// });


//PROMISES
let promise = new Promise((resolve, reject) => {
  // Asynchronous operation
  let success = true;

  if (success) {
    resolve("Operation successful!");
  } else {
    reject("Operation failed!");
  }
});

promise
  .then(result => console.log(result))   // runs if resolved
  .catch(error => console.log(error))    // runs if rejected
  .finally(() => console.log("Done!"));  // runs always




  
  //promises chaining

  new Promise((resolve, reject) => {
  resolve(10);
})
  .then(result => {
    console.log("Step 1:", result);
    return result * 2;  // Pass to next .then()
  })
  .then(result => {
    console.log("Step 2:", result);
    return result + 5;
  })
  .then(result => {
    console.log("Step 3:", result);
  });


  //outpu--Step
/* 1: 10
Step 2: 20
Step 3: 25*/



// Chaining with Asynchronous Operations

function fetchUser() {
  return new Promise(resolve => {
    setTimeout(() => resolve(" User fetched"), 1000);
  });
}

function fetchPosts() {
  return new Promise(resolve => {
    setTimeout(() => resolve(" Posts fetched"), 1000);
  });
}

function fetchComments() {
  return new Promise(resolve => {
    setTimeout(() => resolve(" Comments fetched"), 1000);
  });
}

// Chaining
fetchUser()
  .then(result => {
    console.log(result);
    return fetchPosts();
  })
  .then(result => {
    console.log(result);
    return fetchComments();
  })
  .then(result => {
    console.log(result);
    console.log("All data fetched successfully!");
  })
  .catch(error => {
    console.log("Error:", error);
  });

