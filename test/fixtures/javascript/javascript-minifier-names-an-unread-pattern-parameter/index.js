globalThis.api = [
	function (a, { u }) {
		return a;
	},
	({ u }) => 1,
	({ a, b }, { c }, d) => [a, d],
	async ({ u }) => 2,
	// Parts that run code, a default and `arguments` keep the pattern.
	(a, { u: { v } }) => a,
	(a, { u } = {}) => a,
	(a, { u = console.log("default") }) => a,
	function (a, { u }) {
		return arguments.length;
	}
];
console.log(api[0](1, {}), api[1]({}), api[2]({ a: 1 }, {}, 3));
console.log(api[4](4, { u: {} }), api[5](5), api[6](6, {}), api[7](7, {}));
