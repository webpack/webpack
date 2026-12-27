var trace = [];
function complete(flag) {
	return flag ? void 5 : void 0;
}
function defaults(value = trace.push("default")) {
	return void 0;
}
function apart({ value }) {
	return void 0;
}
function rest(...values) {
	return void 0;
}
console.log(complete(1), complete(0));
console.log(
	defaults(),
	apart({
		get value() {
			trace.push("get");
			return 1;
		}
	}),
	rest(1, 2)
);
try {
	apart(null);
} catch (error) {
	console.log(error.name);
}
console.log(trace.join("|"));
