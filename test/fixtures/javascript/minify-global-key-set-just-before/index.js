var calls = 0;
function id(key) {
	calls++;
	return key;
}
let prop = "_foo",
	object = { [prop]: "bar" };
let name = "_foo",
	made = new (class {
		get [name]() {
			return "got";
		}
	})();
let field = "_foo",
	held = class {
		static [field] = "static";
	};
let late = "_foo",
	later = { first: id("x"), [late]: "kept" };
var hoisted = "_foo",
	accessed = { [hoisted]: "var" };
let base = "_foo",
	heritage = class extends Object {
		[base]() {}
	};
console.log(
	object[id("_foo")],
	made._foo,
	held._foo,
	later._foo,
	accessed._foo,
	typeof heritage.prototype._foo,
	calls
);
