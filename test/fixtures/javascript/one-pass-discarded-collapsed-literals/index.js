function makeLiteral() {
	let p = "metric";
	let t = { [`${p}_x`]: 0, [`${p}_y`]: 0 };
	void t;
	return 1;
}
console.log(makeLiteral());
function makeArray() {
	let p = "array";
	let t = [p];
	void t;
	return 2;
}
console.log(makeArray());
