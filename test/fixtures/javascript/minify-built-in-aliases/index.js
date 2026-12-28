(function () {
	"use strict";
	var log = [];

	// TypeScript's `globalThis.registry ??= make()`.
	var registryHolder;
	(registryHolder = globalThis).__minifyAliasRegistry ??
		(registryHolder.__minifyAliasRegistry = new Map());
	log.push(globalThis.__minifyAliasRegistry instanceof Map);

	// lodash's prototype aliases.
	var objectProto = Object.prototype;
	var arrayProto = Array.prototype;
	var hasOwnProperty = objectProto.hasOwnProperty;
	log.push(hasOwnProperty.call({ a: 1 }, "a"), arrayProto.slice.call([1, 2], 1));

	// Babel's optional chaining of `window?.navigator`.
	var _global;
	log.push(
		typeof ((_global = globalThis) === null || _global === void 0
			? void 0
			: _global.Math)
	);

	// Destructured from the global object.
	const { Infinity: infinity, NaN: notANumber } = globalThis;
	log.push(infinity, notANumber);

	// Keys that name no built-in global.
	const win = globalThis;
	for (let i = 0; i < 2; i++) win[`$minifyAlias${i}`] = i;
	for (let i = 2; i < 3; i++) globalThis[`$minifyAlias${i}`] = arrayProto[0];
	const marker = Symbol.for("minify-alias");
	globalThis[marker] = globalThis[marker] || 1;
	log.push(globalThis.$minifyAlias1, globalThis[marker]);

	// A `delete` sets no prototype.
	const copy = JSON.parse('{"__proto__":1,"kept":2}');
	delete copy.__proto__;
	log.push(Object.keys(copy).join());

	// `Object` under another name runs its writers on plain objects.
	const O = Object;
	const target = {};
	O.defineProperty(target, "value", { value: 3, enumerable: true });
	log.push(target.value);

	// A default, an optional read and a local set twice.
	function measure({ view = globalThis } = {}) {
		return typeof view.Math;
	}
	const maybe = globalThis;
	const performanceNow = maybe?.performance;
	let host;
	host = globalThis;
	host = globalThis;
	log.push(measure(), typeof performanceNow, typeof host.Math);

	// Members taken from `Object`, and its writer of prototypes renamed.
	const { keys } = Object;
	const ObjectAgain = Object;
	function Shape() {}
	ObjectAgain.setPrototypeOf(Shape, Function.prototype);
	log.push(keys({ a: 1 }).length, typeof Shape);

	// Components nothing renders: each goes with its display name.
	function Unused({ value }) {
		return [value, log.length];
	}
	Unused.displayName = "Unused";
	const UnusedArrow = (props) => props.children;
	UnusedArrow.displayName = "UnusedArrow";

	delete globalThis.__minifyAliasRegistry;
	delete globalThis.$minifyAlias0;
	delete globalThis.$minifyAlias1;
	delete globalThis.$minifyAlias2;
	delete globalThis[marker];
	console.log(log.join(" "));
})();
