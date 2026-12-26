// A parameter or `var` spelled like its function hides the function's own name, which
// stays a name where its constant takes the place of its reads.
const kept = (function value(value) {
	const copy = value;
	try {
		throw value;
	} catch (error) {
		console.log(copy, error);
	}
	const { first, bar = value } = { first: value };
	return [value, first, bar];
})(1);
console.log(kept.join());
const again = (function own(item) {
	try {
		throw item;
	} catch (error) {
		console.log(error);
	}
	var own = item;
	return item;
})(2);
console.log(again);
