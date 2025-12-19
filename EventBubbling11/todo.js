//Explanation of Bubbling

// let div =document.querySelector("div");
// let ul= document.querySelector("ul");
// let li = document.querySelector("li");

// div.addEventListener("click", function (){
//     console.log("div was clicked");
// });

// for(li of li){
//     li.addEventListener("click", function (event){
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
// }

// Select elements (TODO):
let btn = document.querySelector("button");   // Add Task button
let ul = document.querySelector("ul");        // Task list
let inp = document.querySelector("input");    // Input field

// Add task on button click
btn.addEventListener("click", function () {
    let task = inp.value.trim();
    if (task === "") return;                  // Prevent empty tasks

    let li = document.createElement("li");    // Create new task
    li.innerText = task;

    ul.appendChild(li);                       // Add to the list
    inp.value = "";                            // Clear input
});

// Event delegation for removing tasks
ul.addEventListener("click", function(event) {
    if (event.target.tagName === "LI") {      // Check if clicked element is <li>
        event.target.remove();                // Remove clicked task
    }
});
