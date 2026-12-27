const scalarIdentity = (value) => value;
console.log(scalarIdentity((value) => value + 1)?.(1));
function complete(flag) {
	return flag ? void 5 : void 0;
}
var config = +globalThis.contextValue;
console.log(complete(1), complete(0));
try {
	noncallable(function (value) {
		console.log(config, value);
	});
} catch (error) {
	console.log(error.name, error.message);
}
console.log(config);
