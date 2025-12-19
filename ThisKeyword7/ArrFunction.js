//Arrow Function

const sum = (a, b) => {
    console.log(a + b);
}

const cube =n =>{
    return n * n * n;
}

const pow =(a,b) => {
    return a ** b;
}
//Implicit Function
const mul =(a , b) => a * b;

//Set Timeout
console.log("hi there!");

setTimeout(() => {
    console.log("Apna college");
 
}, 4000);

console.log("Welcome to");
    
//This with Arrow Function

const student1 = {
     name: "aman",
     mark:95,
     prop:this, //global scope
     getName: function(){
        console.log(this);
        return this.name;
     },

     getMarks: () => {
          console.log(this);  //parent's scope ->window object
        return this.marks;

     },
     getInfo1: function(){
        setTimeout( () => {
            console.log(this); //student
        }, 2000 );

     },
     getInfo2:function(){
        setTimeout(  function() {
            console.log(this);   //window
        }, 2000 );

     }

};

