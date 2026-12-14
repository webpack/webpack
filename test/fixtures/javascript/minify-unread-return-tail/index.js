var a = 1, b = 2;
(function () {
	b = a;
	if (a++ + b--) return 1;
	return;
	var b = {};
})();
console.log(a, b);

var read;
(function () {
	read = function () { return last; };
	if (console.flag) return 1;
	return;
	let last;
})();
try {
	console.log(read());
} catch (error) {
	console.log(error.name);
}

(function self(n) {
	if (n) console.log("named", self(0));
	return 7;
})(1);
(function (n) {
	if (n) console.log("arguments", arguments.callee(0));
	return 8;
})(1);

var saved;
(function () {
	eval("saved = arguments.callee");
	return 9;
})();
console.log("eval", saved());

var thenable = {
	get then() {
		console.log("then");
		return function (resolve) { resolve(1); };
	}
};
(async function () {
	return thenable;
})();

try {
	(function () {
		return class extends [void 0][0] {};
	})();
} catch (error) {
	console.log(error.name);
}
(function () {
	return console.log("effect");
})();
