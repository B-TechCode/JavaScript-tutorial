// //Async Function
// async function greet() {
//     throw "404 page not found";
//     return "hello";
// }

// greet()
//     .then((result) => {
//         console.log("promise was resolved");
//         console.log("result was :", result);
//     })
//     .catch((err) => {
//         console.log("promise was rejected with err :", err);
//     });


//Await Keyword
// async function greet() {
//     let promise = new Promise((resolve) => {
//         setTimeout(() => resolve("Hello, world!"), 2000);
//     });

//     console.log("Waiting for promise...");
//     let result = await promise; // waits here until resolved
//     console.log(result);
// }

// greet();

//Handling Rejection

// async function getData() {
//     try {
//         let promise = new Promise((resolve, reject) => {
//             reject(" Promise Rejected: Something went wrong");
//         });

//         let result = await promise;  // throws error because rejected
//         console.log("Result:", result);
//     } catch (error) {
//         console.log("Caught Error:", error);
//     }
// }

// getData();


