const accoutId = 123456;
let accountEmail = "bdeshani@gmail.com";
var accountPassword = "12345";
accountCity = "Rajkot";
let accountCountry;

// accountId = 12; // not allowed
console.log(accoutId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

accountEmail = "b@gmail.com";
accountPassword = "12";


console.table([accoutId, accountEmail, accountPassword, accountCity,accountCountry]);

