"use strict";

(function () {
	console.log(Object.getOwnPropertyNames(class {
		[arguments[0]]() {}
	}.prototype).join());
})("method");

(function () {
	console.log(new (class extends arguments[0] {})(2).length);
})(Array);

(function () {
	console.log(Object.getOwnPropertyNames(new (class {
		[arguments[0]] = 5;
	})()).join());
})("field");

(function () {
	class Value {
		static [arguments[0]] = 8;
	}
	console.log(Value.field);
})("field");

(function () {
	console.log(Object.getOwnPropertyNames(class {
		[new.target]() {}
	}.prototype).join());
})();

(function () {
	console.log(Object.getOwnPropertyNames(class {
		[this === undefined ? "none" : "some"]() {}
	}.prototype).join());
})();

(function () {
	class Value {
		value = 3;
		read() {
			return this.value;
		}
		static value = 4;
		static read() {
			return this.value;
		}
	}
	console.log(new Value().read(), Value.read());
})();
