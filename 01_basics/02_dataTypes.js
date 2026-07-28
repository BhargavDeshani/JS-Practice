"use strict"; // treat all JS code as newer version
// alert(3 + 4); // we are using nodejs,not browser

console.log(3 + 4); //code readability should be high

console.log("Bhargav");

let name = "Bhargav"; // String data type
let age = 20; // Number data type
let isLoggedIn = false; // Boolean data type
let state; // undefined
let city = null; // null => standalone value

// number => 2 to power 53
// bigint
// String => ""
//  boolean => true /false
// null => standalone value
// undefined => value taken by a variable that is not yet defined
// symbol => unique

// object => key value pair

console.log(typeof "Bhargav");
console.log(typeof undefined); // undefined
console.log(typeof null); // object

let s = 2;
if (s === "2") {
  console.log("variable is truthy");
}
