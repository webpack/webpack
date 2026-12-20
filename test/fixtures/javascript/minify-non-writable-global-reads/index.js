Infinity = 0;
console.log(Infinity);
NaN = 0;
console.log(NaN);
undefined = 0;
console.log(undefined);
function parameter(Infinity) {
	Infinity = 0;
	console.log(Infinity);
}
parameter(1);
function local() {
	var NaN = 1;
	NaN = 0;
	return NaN;
}
console.log(local());
