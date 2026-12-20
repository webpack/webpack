(function () {
	function load(value) {
		return value + 1;
	}
	globalThis.service = function (callback = load) {
		return callback;
	};
})();
console.log(service()(1), service()(2));
function holder(item) {
	(function () {
		function read() {
			return item.value;
		}
		console.log(read(), read());
	})();
	console.log("after");
}
holder({ value: 1 });
holder({ value: 2 });
function shadowed(item) {
	var read = "outer";
	(function () {
		function read() {
			return item.value;
		}
		console.log(read(), read());
	})();
	console.log(read);
}
shadowed({ value: 3 });
shadowed({ value: 4 });
function nested(item) {
	(function () {
		function read() {
			return 1;
		}
		if (item) {
			function read() {
				return 2;
			}
		}
		console.log(read(), typeof read);
	})();
	console.log(typeof read);
}
nested(true);
nested(false);
function lexical(item) {
	(function () {
		function read() {
			return current;
		}
		let current = item.value;
		console.log(read(), read());
	})();
}
lexical({ value: 5 });
lexical({ value: 6 });
function strict(item) {
	"use strict";
	(function () {
		function read() {
			return item.value;
		}
		console.log(read(), read());
	})();
}
strict({ value: 7 });
strict({ value: 8 });
function twice(item) {
	(function () {
		function read() {
			return 1;
		}
		console.log(read(), read());
		function read() {
			return item.value;
		}
	})();
}
twice({ value: 9 });
twice({ value: 10 });
