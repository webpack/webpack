(function () {
	function sharedLoad(value) {
		return value + 1;
	}
	function sharedHook(callback = sharedLoad) {
		return callback;
	}
	globalThis.sharedDefault = function () {
		return sharedHook();
	};
})();
console.log(sharedDefault() === sharedDefault(), sharedDefault()(2));

function directDefault() {
	return (function (callback = sharedDefault) {
		return callback;
	})();
}
console.log(directDefault() === sharedDefault);

var callback = "outer";
function selfDefault() {
	return (function (callback = callback) {
		return callback;
	})();
}
try {
	console.log(selfDefault());
} catch (error) {
	console.log(error.name);
}

function namedSelf() {
	return (function same(callback = same) {
		return callback;
	})();
}
const same = namedSelf();
console.log(same() === same);

function capturedDefault() {
	function load() {
		return "outer";
	}
	function hook(callback = load) {
		return callback;
	}
	return function () {
		function load() {
			return "inner";
		}
		console.log(load());
		return hook();
	};
}
console.log(capturedDefault()()());

function ownArguments() {
	return (function (callback = arguments) {
		return callback;
	})();
}
console.log(ownArguments().length);

let defaultCalls = 0;
function side() {
	defaultCalls++;
	return 42;
}
function effectfulDefault(callback = side()) {
	return callback;
}
console.log(effectfulDefault(), defaultCalls);

function suppliedDefault() {
	return (function (callback = sharedDefault) {
		return callback;
	})(7);
}
console.log(suppliedDefault());

async function asynchronousDefault(callback = sharedDefault) {
	return callback;
}
function readAsynchronous() {
	return asynchronousDefault();
}
console.log(readAsynchronous() instanceof Promise);

function* generatorDefault(callback = sharedDefault) {
	return callback;
}
function readGenerator() {
	return generatorDefault();
}
console.log(readGenerator().next().value === sharedDefault);
