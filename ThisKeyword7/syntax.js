const student = {
    name: "Aakash",
    age:23,
    eng:95,
    math:93,
    phy:97,

    getAvg(){
        let avg = (this.eng + this.math + this.phy)/3;
        console.log(avg);
    }
}

//Try & Catch Block

console.log("hello");
console.log("hello");
try{
    console.log(a);
    
}catch{
    console.log("caught an error.. a is not defined");
}

console.log("hello");
console.log("hello");
console.log("hello");