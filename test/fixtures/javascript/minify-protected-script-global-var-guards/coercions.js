var NaN, Infinity, undefined;
var operand = {
	valueOf: function () {
		console.log("convert");
		return 3;
	}
};
console.log(operand == NaN, operand != NaN);
operand == NaN;
operand != NaN;
console.log(operand < NaN, operand <= NaN, operand > NaN, operand >= NaN);
operand < NaN;
operand <= NaN;
operand > NaN;
operand >= NaN;
try { class InvalidNaN extends NaN {} }
catch (error) { console.log("nan:" + error.name); }
try { class InvalidInfinity extends Infinity {} }
catch (error) { console.log("infinity:" + error.name); }
try { [class extends [undefined][0] {}]; }
catch (error) { console.log("undefined:" + error.name); }
