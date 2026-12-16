globalThis.impossible = (value) => {
	return "stirng" === typeof value.content && console.log("unexpected");
};
globalThis.possible = (value) => {
	return "string" === typeof value.content && console.log("string");
};
const value = {
	get content() {
		console.log("getter");
		return "";
	}
};
console.log(globalThis.impossible(value));
globalThis.possible(value);
