//Bind Explanation

// let person = {
//   firstName: "Aakash",
//   lastName: "Chaurasiya",
//   fullName: function() {
//     return this.firstName + " " + this.lastName;
//   }
// };

// let member = {
//   firstName: "Rashim",
//   lastName: "Sunar"
// };

// Bind the fullName function to 'member'
let fullName = person.fullName.bind(member);

console.log(fullName()); // Output: Rashim Sunar

// Define an object with a method
let person = {
  firstName: "Aakash",
  lastName: "Chaurasiya",
  fullName: function(city, country) {
    return this.firstName + " " + this.lastName + " from " + city + ", " + country;
  }
};

// Define another object
let member = {
  firstName: "Rashim",
  lastName: "Sunar"
};

// ------------------------------
// 1️⃣ Using call()
// ------------------------------
console.log("Using call():");
console.log(person.fullName.call(member, "Kathmandu", "Nepal"));
// Immediately invokes fullName with 'member' as this

// ------------------------------
// 2️⃣ Using apply()
// ------------------------------
console.log("\nUsing apply():");
console.log(person.fullName.apply(member, ["Pokhara", "Nepal"]));
// Same as call(), but arguments are passed as an array

// ------------------------------
// 3️⃣ Using bind()
// ------------------------------
console.log("\nUsing bind():");
let boundFunction = person.fullName.bind(member, "Biratnagar", "Nepal");
// bind() returns a *new function* — it doesn't call it immediately
console.log(boundFunction()); // Call it later when needed
