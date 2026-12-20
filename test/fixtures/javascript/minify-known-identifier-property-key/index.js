var object = { a: 1 };
var lookup = function (key) {
	if (object[key]) return "PASS";
};
console.log(lookup("a"));
