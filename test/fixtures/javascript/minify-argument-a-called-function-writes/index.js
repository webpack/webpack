var log = [];
function declared(value) {
	log.push(
		(function (before) {
			change();
			return before;
		})(value)
	);
	function change() {
		value = "declared";
	}
	return value;
}
function handed(value) {
	var held = ((before) => (runs[0](), before))(value);
	return held + value;
	function change() {
		value = "handed";
	}
}
var runs = [() => log.push("run")];
function stored(value) {
	var before = ((held) => {
		runs.pop()();
		return held;
	})(value);
	return before + value;
	function store() {
		runs.push(change);
	}
	function change() {
		value = "stored";
	}
}
console.log(declared("first"), handed("second"), stored("third"), log.join());
