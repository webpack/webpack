var seen = [];
function f(a) {
	var c;
	function g() {
		return (c = (0, a && (seen.push(1), 4)));
	}
	var b = g();
	return b;
}
function h() {
	var c;
	function g() {
		return (c = (seen.push(2), 5));
	}
	return [].concat(g()).length;
}
console.log(f(1), f(0), h(), seen);
