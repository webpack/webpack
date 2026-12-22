for (const name of Object.keys(globalThis.numericIdentityContexts)) {
	const probe = globalThis.numericIdentityContexts[name];
	console.log(name, "number", probe(3));
	for (const kind of ["bigint", "object"]) {
		const value =
			kind === "bigint"
				? BigInt("1")
				: {
						valueOf() {
							console.log(name, "valueOf");
							return BigInt("1");
						}
					};
		try {
			console.log(name, kind, probe(value));
		} catch (error) {
			console.log(name, kind, error.name, error.message);
		}
	}
}
