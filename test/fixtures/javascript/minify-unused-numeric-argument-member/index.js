globalThis.number = 10;
(function (argument) {
	for (globalThis.key in "x") {
		argument.value;
		console.log(globalThis.key);
	}
})(--globalThis.number);
console.log(globalThis.number);

globalThis.logPropertyRead = function (argument) {
	try {
		argument.value;
	} catch (error) {
		console.log(error.name);
	}
};
globalThis.logPropertyRead(null);
globalThis.logPropertyRead({
	get value() {
		console.log("getter");
	}
});
