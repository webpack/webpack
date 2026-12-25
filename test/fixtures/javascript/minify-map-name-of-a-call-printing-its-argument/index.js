// A call printing as the name passed to it is mapped to that name, not under it
// at the callee.
function outer(value) {
	function around(x) {
		return console.log(x === x, called(x));
	}
	function called(item) {
		return item;
	}
	around(null);
	console.log(value);
}
console.log(typeof outer(1));
console.log(typeof outer(2));
