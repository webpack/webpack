class Base {
	constructor(name) {
		console.log("base", name);
	}
	run() {
		console.log("run");
		return this;
	}
}
const note = name => {
	console.log("note", name);
	return Base;
};

(() => {
	class First extends Base {
		static mark = note("first");
		own() {
			return 1;
		}
	}
	new First("a").run();
})();
(() => {
	class Second extends note("second") {}
	console.log(new Second("b") instanceof Base);
})();
// What runs before the read stays before the class.
(() => {
	class Third extends note("third") {}
	console.log(note("argument") === Base, new Third("c") instanceof Base);
})();
// A static call reads the class itself first.
(() => {
	class Fourth extends Base {
		static mark = note("fourth");
		static go() {
			console.log("go");
		}
	}
	Fourth.go();
})();
