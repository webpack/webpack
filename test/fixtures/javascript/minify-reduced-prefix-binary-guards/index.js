function truthValue(value) {
	console.log("prefix", value);
	return value;
}
if (truthValue("x") + "!") console.log("then");
console.log(
	(function () {
		console.log("value");
		return 3;
	})() + 2
);
try {
	"" +
		(function () {
			console.log("throw");
			throw "boom";
		})();
} catch {
	console.log("caught");
}
