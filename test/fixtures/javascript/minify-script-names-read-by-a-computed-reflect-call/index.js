// A method no spelling names may read any global of the script.
var firstName = 1;
var lastName = 2;
var part = "g";
var method = "getOwnPropertyDescriptor";
console.log(Reflect[part + "et"](this, "firstName"));
console.log(Object[method](this, "lastName").value);
