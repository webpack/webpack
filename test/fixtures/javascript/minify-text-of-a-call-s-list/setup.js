// What the cases read without declaring: each logs its call and gives back what it was passed first.
for (const name of ["say", "given", "other"]) {
	globalThis[name] = function (...values) {
		console.log(
			name,
			...values.map((value) =>
				typeof value === "function" ? "function" : JSON.stringify(value)
			)
		);
		return values[0];
	};
}
globalThis.nothing = undefined;
// Runs nothing, as the calls marked pure say.
globalThis.quiet = function () {};
