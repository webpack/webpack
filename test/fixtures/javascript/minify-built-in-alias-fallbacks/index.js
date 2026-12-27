(function () {
	"use strict";
	var log = [];
	const keyOf = (value) => (Date.now() > 0 ? value : "");

	// A parameter set to the global object, which `arguments` may alias.
	function rootOf(target) {
		target = globalThis;
		return typeof target.Math;
	}
	log.push(rootOf({}));

	// The global object read at a key not known.
	const root = globalThis;
	const name = keyOf("Math");
	log.push(typeof root[name]);

	// `Object.prototype` written at keys not known.
	const objectProto = Object.prototype;
	const key = keyOf("minifyFallback");
	objectProto[key] = 1;
	for (let i = 0; i < 1; i++) objectProto[`$minifyFallback${i}`] = 2;
	log.push({}.minifyFallback, {}.$minifyFallback0);
	delete objectProto[key];
	delete objectProto.$minifyFallback0;

	// A symbol from `Symbol()` keys the global object.
	const marker = Symbol("minify-fallback");
	globalThis[marker] = 3;
	log.push(globalThis[marker]);
	delete globalThis[marker];

	// A component nothing renders, kept while a fallback notes every built-in.
	function Unused() {
		return log;
	}
	Unused.displayName = "Unused";

	console.log(log.join(" "));
})();
