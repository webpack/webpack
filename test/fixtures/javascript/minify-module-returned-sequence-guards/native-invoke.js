for (const prefix of [3, 1n]) {
	globalThis.input = function () {
		console.log("bitwise-prefix", prefix);
		return prefix;
	};
	for (const name of Object.keys(guardFns)) {
		for (const make of [
			() => 2,
			() => 1n,
			() => Symbol("s"),
			() => ({
				valueOf() {
					console.log("valueOf");
					return 1n;
				}
			}),
			() => ({
				[Symbol.toPrimitive](hint) {
					console.log("primitive", hint);
					return 3;
				}
			})
		]) {
			try {
				console.log(name, "result", guardFns[name](make()));
			} catch (error) {
				console.log(name, error.name, error.message);
			}
		}
	}
}
