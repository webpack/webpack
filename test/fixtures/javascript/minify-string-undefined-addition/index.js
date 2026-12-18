function a(value) {
	try {
		throw "Stuff";
	} catch (undefined) {
		console.log("caught: " + undefined);
	}
	console.log("undefined is " + undefined);
	return value === undefined;
}
console.log(a(), a(1));
