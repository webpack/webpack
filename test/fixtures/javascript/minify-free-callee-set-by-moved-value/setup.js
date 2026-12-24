let calls = 0;
globalThis.effect = () => console.log("effect", 0);
globalThis.Effect = function () { console.log("Effect", 0); };
globalThis.sideEffect = () => {
	const call = ++calls;
	globalThis.effect = () => console.log("effect", call);
	globalThis.Effect = function () { console.log("Effect", call); };
	return call;
};
globalThis.getter = { get value() { return sideEffect(); } };
globalThis.iterable = { *[Symbol.iterator]() { yield sideEffect(); } };
