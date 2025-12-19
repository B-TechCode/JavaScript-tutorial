let div = document.querySelector("div");
console.log(div);

//About Attribute
let id = div.getAttribute("id");
console.log(id);

let name =  div.getAttribute("name");
console.log(name);


let para = document.querySelector("p");
console.log(para.getAttribute("class"));

//About SetAttribute

let para1 = document.querySelector("p");
console.log(para.setAttribute("class , newClass"));


//Insert Element

let newBtn = document.createElement("button");
newBtn.innerText = "click me!";
console.log(newBtn);

let div1 = document.querySelector("div");
div.append(newBtn);