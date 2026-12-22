function describe(value) {
	const outer = { value };
	return [outer.value, [value + 1].map(value => ({ value }))[0].value];
}
console.log(describe(4).join());
