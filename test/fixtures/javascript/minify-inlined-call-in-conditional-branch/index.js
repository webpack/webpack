// A branch of `?:` takes no braces: a call printing as what its function runs joins the sequence there.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.callFirst = function (value) {
	function guarded() {
		if (globalThis.note(value)) globalThis.note("guarded");
	}
	return function (test) {
		if (test) {
			guarded();
			globalThis.note("after");
		} else {
			globalThis.note("else");
		}
	};
};
globalThis.callBeforeIf = function (value) {
	function guarded() {
		if (globalThis.note(value)) globalThis.note("guarded");
	}
	return function (test) {
		if (test) {
			guarded();
			if (globalThis.note(0) || globalThis.note(value)) globalThis.note("after");
		} else {
			globalThis.note("else");
		}
	};
};
globalThis.callAfterIf = function (value) {
	function plain() {
		globalThis.note(value);
	}
	return function (test) {
		if (test) {
			globalThis.note("then");
		} else {
			if (globalThis.note(value)) globalThis.note("before");
			plain();
		}
	};
};
for (const make of [globalThis.callFirst, globalThis.callBeforeIf, globalThis.callAfterIf]) {
	for (const value of [0, 1]) {
		const run = make(value);
		run(true);
		run(false);
	}
}
console.log(globalThis.order.join());
