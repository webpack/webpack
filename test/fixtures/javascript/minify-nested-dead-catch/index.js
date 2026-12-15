try {
} catch (e) {
	try {
	} catch (e) {
		var e = "e";
		console.log(e === "e");
	}
}
console.log(e === undefined, eval("e"));
function f() {
	try {
	} catch (a) {
		try {
			throw 2;
		} catch (a) {
			var a = 3;
		}
		a = 4;
	}
	return [a, a];
}
console.log(f());
