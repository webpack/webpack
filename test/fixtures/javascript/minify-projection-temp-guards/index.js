function load(n) {
	return { first: n, second: n + 1 };
}
function short() {
	var r = load(1),
		first = r.first,
		second = r.second;
	return first + second;
}
function twice() {
	var temporaryOne = load(1),
		a = temporaryOne.first,
		b = temporaryOne.second;
	var temporaryTwo = load(5),
		c = temporaryTwo.first,
		d = temporaryTwo.second;
	return [a, b, c, d];
}
function evaluated() {
	var temporaryResult = load(1),
		a = temporaryResult.first,
		b = temporaryResult.second;
	return a + b + eval("temporaryResult.first");
}
console.log(short(), twice(), evaluated());
