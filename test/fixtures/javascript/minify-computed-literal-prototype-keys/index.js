// A store to a plain class's own `prototype` runs only its value, where a
// computed key is a primitive; an accessor so named still takes the store.
(class {
	["destroy"]() {}
}).prototype.destroy = console.log("method");
(class {
	set ["destroy"](value) {
		console.log("setter", value);
	}
}).prototype.destroy = 1;
(class {
	set [5](value) {
		console.log("number", value);
	}
}).prototype[5] = 2;
(class {
	static set ["destroy"](value) {
		console.log("static", value);
	}
}).prototype.destroy = 3;
console.log("done");
