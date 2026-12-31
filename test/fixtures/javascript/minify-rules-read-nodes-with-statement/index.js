var level;
function setLevel() {
	level = 5;
}
setLevel();
function run(value) {
	function method(a) {
		console.log(typeof this, a);
	}
	const holder = { method: method };
	holder.method(value);
}
run(3);
with ({ level: 6 }) {
	console.log(level);
}
console.log(level);
