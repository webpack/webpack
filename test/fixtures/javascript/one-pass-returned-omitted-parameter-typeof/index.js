console.log("omitted", (function (a, b) {
	var a = b;
	return typeof a;
})([]));

console.log("supplied", (function (a, b) {
	var a = b;
	return typeof a;
})([], 42));

let calls = 0;
function argument() {
	console.log("argument", ++calls);
	return [];
}
console.log("effectful", (function (a, b) {
	var a = b;
	return typeof a;
})(argument()));

console.log("default", (function (a, b = (calls++, 42)) {
	var a = b;
	return typeof a;
})([]), calls);

console.log("rest", (function (a, ...b) {
	var a = b;
	return typeof a;
})([]));

try {
	console.log("destructured", (function (a, { b }) {
		var a = b;
		return typeof a;
	})([]));
} catch (error) {
	console.log(error.name);
}

console.log("written", (function (a, b) {
	b = 1;
	var a = b;
	return typeof a;
})([]));

console.log("alias write", (function (a, b) {
	var a = b;
	a = 1;
	return typeof a;
})([]));

console.log("eval", (function (a, b) {
	var a = b;
	eval("a = 1");
	return typeof a;
})([]));

console.log("arguments", (function (a, b) {
	var a = b;
	arguments[0] = 1;
	return typeof a;
})([]));

console.log("async", (async function (a, b) {
	var a = b;
	return typeof a;
})([]) instanceof Promise);

console.log("generator", (function* (a, b) {
	var a = b;
	return typeof a;
})([]).next().value);

(function () {
	var undefined = 42;
	console.log("shadow", (function (a, b) {
		var a = b;
		return typeof a;
	})([]), undefined);
})();

console.log("missing global", (function (a, b) {
	return typeof missingGlobal;
})());

console.log("comment", (function (a, b) {
	/* @license keep-returned-typeof */
	var a = b;
	return typeof a;
})([]));

function indirectType() {
	return (function (a, b) {
		var a = b;
		return typeof a;
	})([]);
}
try {
	indirectType()();
} catch (error) {
	console.log("call", error.name);
}
console.log("typeof result", typeof indirectType());
console.log("delete result", delete indirectType());
