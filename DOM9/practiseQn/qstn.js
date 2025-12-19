/* Create a new button element, Give it a text "click me", background color of red and
   text color of White.(insert the button as the first element inside the body tag)
*/

let newBtn = document.createElement("button");
newBtn.innerText = "click me!";

newBtn.style.color = "white";
newBtn.style.backgroundColor ="red";
document.querySelector("body").prepend(newBtn);

//2nd Question

let para = document.querySelector("p");