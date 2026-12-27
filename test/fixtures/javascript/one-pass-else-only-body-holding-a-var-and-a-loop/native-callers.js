var input = (function () { var n = 2; n *= 6; return n; })();
function consume(coefficient) {
	for (const value of [2, 1n, Symbol("native"), { valueOf: function () { console.log("valueOf"); return 1n; } }]) {
		try { console.log(value * (coefficient - 11)); }
		catch (error) { console.log(error.name, error.message); }
	}
}
consume(input);
var scalar = (function () { var n = 2; n /= 2; return n; })();
function useScalar(coefficient) {
	try { console.log(1n * coefficient); }
	catch (error) { console.log(error.name, error.message); }
}
useScalar(scalar);
console.log("after");
