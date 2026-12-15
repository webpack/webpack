function id(value) {
	console.log(typeof value === "function" ? value() : value);
}
const string = "aaa";
id(string);
id(string);
id(string);
id(string);
id("literal");
id("literal");
id(function () { return 1; });
id(function () { return 1; });
