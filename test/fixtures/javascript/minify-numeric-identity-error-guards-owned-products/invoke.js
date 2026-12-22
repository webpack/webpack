globalThis.recordOwnedProduct = function (label) {
	console.log("effect", label);
};
globalThis.ownedCoefficient = {};
Object.defineProperty(globalThis.ownedCoefficient, "value", {
	get() {
		console.log("coefficient getter");
		return 2;
	}
});
Object.defineProperty(globalThis.ownedCoefficient, "two", {
	get() {
		console.log("callee getter");
		return function () {
			console.log("receiver", this === globalThis.ownedCoefficient);
			return 2;
		};
	}
});
for (const name of Object.keys(globalThis.ownedProductChecks)) {
	const probe = globalThis.ownedProductChecks[name];
	for (const kind of ["number", "negativeZero", "string", "object", "bigint", "symbol"]) {
		const value = kind === "number" ? 3 : kind === "negativeZero" ? -0 :
			kind === "string" ? "4" : kind === "bigint" ? BigInt("1") :
				kind === "symbol" ? Symbol("product") : {
					valueOf() {
						console.log(name, "valueOf");
						return 5;
					}
				};
		try {
			const result = probe(value);
			console.log(name, kind, typeof result, Object.is(result, -0) ? "-0" : String(result));
		} catch (error) {
			console.log(name, kind, error.name, error.message);
		}
	}
}
