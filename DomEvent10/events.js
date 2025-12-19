//Event Handling

// let btn1 = document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("btn1 was clicked");
//     let a =26;
//     a++;
//     console.log(a);
// };

// let div = querySelector("div");
// div.onmouseover = () => {
//     console.log("you are inside div");
// }


//Event Object 
let btn1 = document.querySelector("#btn1");

// btn1.onclick = (e) => {
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX, e.clientY);  
// };

// let div = querySelector("div");
// div.onmouseover = () => {
//     console.log("you are inside div");
// }


//Event Listener

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked!");
// });

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked!-handler2");
// });


// const handler3 = () => {
//     console.log("button1 was clicked!-handler3");
// };

// btn1.addEventListener("click", handler3);

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked!-handler4");
// });

// btn1.removeEventListener("clck", handler3);


//Create a toggle button that changes the screen to dark-made when clicked and light-mode when clicked again.

let modeBtn=document.querySelector("#mode");

let currMode = "light"; //dark

modeBtn.addEventListener("click", () => {
    if(currMode === "light"){
        currMode = "Dark";
        document.querySelector("body").style.backgroundColor = "black";
    }else{
        currMode = "light";
         document.querySelector("body").style.backgroundColor = "white";

    }
    console.log(currMode);
});