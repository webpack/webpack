var a = {};
function run(read) {
	try {
		console.log(read());
	} catch (error) {
		console.log(error.name);
	}
}
a.shorthand = function () {
	return (function () {
		var z = { q }.q;
		return 0;
	})();
};
a.keyed = function () {
	return (function () {
		var z = { p: q }.p;
		return 1;
	})();
};
a.arrow = function () {
	return (() => {
		var z = { q }.q;
		return 2;
	})();
};
function declared() {
	return (function () {
		var z = { q }.q;
		return 3;
	})();
}
function logged(object) {
	function log() {}
	function read() {
		var unused = log(object.read);
		return 4;
	}
	return read();
}
function emptied(object) {
	return (function () {
		var unused = (function () {})(object.read);
		return 5;
	})();
}
run(a.shorthand);
run(a.keyed);
run(a.arrow);
run(declared);
var counted = {
	get read() {
		console.log("read");
		return 1;
	}
};
console.log(logged(counted), emptied(counted));
