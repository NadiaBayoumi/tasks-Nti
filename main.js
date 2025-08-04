// 1. create variables of different data type
// string
var myName = "Nadia";
console.log(myName);
// Number
var myAge = 21;
console.log(myAge);
// Boolean
var isStudent = true;
console.log(isStudent);
// Null
var emptyValue = null;
console.log(emptyValue);
// undefined
var notAssigned;
console.log(notAssigned);



// 2.Use console.log() to print the values of these variables in the console\
// تعريف المتغيرات
var myString = "Hello";
var myNumber = 4;
var myBoolean = true;
var myNull = null;
var myUndefind;
// طباعة القيم
console.log(myString);
console.log(myNumber);
console.log(myBoolean);
console.log(myNull);
console.log(myUndefind);


// 3. Use typeof to check the type of each variable and display it using console.console.log
console.log( typeof myString);
console.log( typeof myNumber);
console.log( typeof myBoolean);
console.log( typeof myNull);
console.log(typeof myUndefind);


// 4. Create two string variables (firstName and lastName) and concatenate them:
// - Using the old way (via +).
// Using the modern approach (via Template Literals)
var firstName = "Nadia";
var lastName = "Bayoumi";
// the old way (via +).
console.log(firstName + lastName);
// the modern approach (via Template Literals)
console.log(`${ firstName }${ lastName }`);



// Task 2: Working with Data and Basic Validation
// Task:
// 1. Create two variables containing text:
// - Username.
// - Password.
// 2. Perform a basic validation using if:
// - If the username is empty, display an alert saying: "Username is required".
// - If the password is less than 8 characters, display an alert saying: "Password must be at least 8
// characters".
// 3. Use console.log() to display the username and password after they pass the 
var username = "Nadia";
var password = "12345678";

if (username === "") {
  alert("Username is required");
} else if (password.length < 8) {
  alert("Password must be at least 8 characters");
} else {
  console.log("Username:", username);
  console.log("Password:", password);
}