function select(test, left, right, key) {
	var target;
	console.log(target);
	if (test()) {
		target = left();
	} else {
		target = right();
	}
	target[key()] = "set";
	console.log(target.value);
}

function independentWrite(test, left, right, other) {
	var target;
	console.log(target);
	if (test()) {
		target = left();
	} else {
		target = right();
	}
	other.value = "other";
	console.log(target.value);
}

function run(choice) {
	const first = {
		get value() {
			return "first";
		},
		set value(value) {
			console.log("first", value);
		}
	};
	const second = {
		get value() {
			return "second";
		},
		set value(value) {
			console.log("second", value);
		}
	};
	const test = () => (console.log("test"), choice);
	const left = () => (console.log("left"), first);
	const right = () => (console.log("right"), second);
	const key = () => (console.log("key"), "value");
	select(test, left, right, key);
	independentWrite(test, left, right, second);
}
run(true);
run(false);

(function () {
	var root = this;
	var previous = root.Registry;
	var Registry;
	if (typeof exports !== "undefined") {
		Registry = exports;
	} else {
		Registry = root.Registry = {};
	}
	Registry.version = "updated";
	console.log(Registry.version);
})();
