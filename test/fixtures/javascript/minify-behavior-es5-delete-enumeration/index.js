var prototype = { inherited: 1 };
var object = Object.create(prototype);
object.first = 2;
object.second = 3;
Object.defineProperty(object, "hidden", { value: 4, enumerable: false });
console.log(Object.keys(object).join("|"), "inherited" in object);
delete object.first;
object.first = 5;
var keys = [];
for (var key in object) keys.push(key + ":" + object[key]);
console.log(keys.join("|"));
Object.defineProperty(object, "fixed", { value: 6, configurable: false });
console.log(delete object.fixed, object.fixed);
(function () {
	"use strict";
	try { delete object.fixed; } catch (error) { console.log(error.name); }
})();
console.log(Object.getOwnPropertyNames(object).join("|"));
