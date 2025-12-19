//IIFE (enclosed scope) + closure + privacy
//global namespace polluted nahi hotaa

const singleton=(function(){
    let instance;  //Store the single instance
     function createInstance(){
        const object =new object({message: "I am the only istance!"});

        return object;
     }

     return{
        getInstance:function(){
            if(!instance){   //if yaha per instance nahi hai toh 
                instance = createInstance(); //create only once

            }
            return instance;
        }
     }
}) ();

const instance1 = singleton.getInstance();
const instance2 =singleton.getInstance();

console.log(instance1 === instance2);//true
console.log(instance1.message); // I am the only instance!