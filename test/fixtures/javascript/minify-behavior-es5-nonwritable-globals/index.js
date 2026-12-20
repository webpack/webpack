// A module parse refuses this HTML comment, so the file stays a script.
<!--
var undefined = 1;
var NaN = 2;
var Infinity = 3;
console.log(undefined, NaN, Infinity);
undefined = 4;
NaN = 5;
Infinity = 6;
console.log(undefined, NaN, Infinity);
console.log(typeof undefined, NaN !== NaN, Infinity > 0);
(function () {
	console.log(undefined, NaN, Infinity);
})();
