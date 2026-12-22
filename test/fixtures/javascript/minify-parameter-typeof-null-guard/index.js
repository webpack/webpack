function present(input) {
	return input !== null && typeof input !== "undefined";
}
console.log([null, undefined, false, 0, {}].map(present).join());
