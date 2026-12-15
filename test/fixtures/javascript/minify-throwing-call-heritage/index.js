try {
	class UnusedArray extends Array(6) {}
	console.log("missed array");
} catch (error) {
	console.log(error.name);
}
try {
	class UnusedNestedArray extends [Array(6)][0] {}
	console.log("missed nested array");
} catch (error) {
	console.log(error.name);
}
try {
	class UnusedObject extends Object() {}
	console.log("missed object");
} catch (error) {
	console.log(error.name);
}
try {
	class UnusedNumber extends Number(0) {}
	console.log("missed number");
} catch (error) {
	console.log(error.name);
}
class ValidArray extends Array {}
class ValidNull extends null {}
class ValidFunction extends function () {} {}
console.log("valid heritage");
