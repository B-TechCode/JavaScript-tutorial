//Local Storage is a browser storage that lets you store the data permanently.

let key = prompt("Enter key you want to set")
let value= prompt("Enter value you want to set")

//Store the data
localStorage.setItem(key, value)
console.log(`The value at ${key} is ${localStorage.getItem(key)}`)

//Read the Data
localStorage.getItem(key)

//Delete one key 
localStorage.removeItem(key)


//Delete Everything
localStorage.clear()
 
0
