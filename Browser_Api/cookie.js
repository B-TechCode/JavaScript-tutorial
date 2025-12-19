//Cookies Explanation

// console.log(document.cookie)
// document.cookie = "name=Aakash"
// console.log(document.cookie)


//URIencodeComponent  --it depends upon Browser

console.log(document.cookie)
document.cookie = "name=Aakash"
let key=prompt("Emter your key")
let value = prompt("Enter your value")
document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
console.log(document.cookie)