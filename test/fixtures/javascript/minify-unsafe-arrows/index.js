var plain = function (x) {
	return x + 1;
};
var asyncPlain = async function (x) {
	return x * 2;
};
var readsThis = function () {
	return this.value;
};
var readsArguments = function () {
	return arguments.length;
};
var named = function count(n) {
	return n > 0 ? count(n - 1) + 1 : 0;
};
var generator = function* () {
	yield 1;
};
var constructed = new function () {
	this.made = true;
}();
var object = {
	value: 3,
	read() {
		return this.value;
	},
	add(x) {
		return x + 1;
	},
	twice: function (x) {
		return x * 2;
	},
	get size() {
		return 4;
	}
};
class Base {
	label() {
		return "base";
	}
}
class Child extends Base {
	label() {
		return "child of " + super.label();
	}
}
console.log(plain(1));
asyncPlain(2).then((value) => console.log("async", value));
console.log(readsThis.call({ value: "this" }), readsArguments(1, 2, 3));
console.log(named(3), generator().next().value, constructed.made);
console.log(object.read(), object.add(1), object.twice(2), object.size);
console.log(new Child().label());
