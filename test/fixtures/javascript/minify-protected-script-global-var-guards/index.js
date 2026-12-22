var NaN, Infinity, undefined;
console.log(Number.isNaN(NaN), Infinity === 1 / 0, undefined === void 0);
(function (NaN, Infinity, undefined) {
	console.log(NaN, Infinity, undefined);
})(11, 12, 13);
(function () {
	var NaN = 21, Infinity = 22, undefined = 23;
	console.log(NaN, Infinity, undefined);
})();
{
	let NaN = 31, Infinity = 32, undefined = 33;
	console.log(NaN, Infinity, undefined);
}
function dynamic() {
	eval("var NaN=41,Infinity=42,undefined=43");
	console.log(NaN, Infinity, undefined);
}
dynamic();
var holder = { NaN: 51, Infinity: 52, undefined: 53 };
with (holder) {
	console.log(NaN, Infinity, undefined);
	var NaN = 61;
	console.log(NaN);
}
console.log(holder.NaN, Number.isNaN(NaN));
