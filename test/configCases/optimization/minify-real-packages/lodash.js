const _ = require("lodash");

it("lodash groups and orders an order report", () => {
	const orders = [
		{ customer: "Ada", total: 12 },
		{ customer: "Lin", total: 7 },
		{ customer: "Ada", total: 8 }
	];
	const report = _.chain(orders)
		.groupBy("customer")
		.map((items, customer) => ({ customer, total: _.sumBy(items, "total") }))
		.orderBy(["total", "customer"], ["desc", "asc"])
		.value();
	expect(report).toEqual([
		{ customer: "Ada", total: 20 },
		{ customer: "Lin", total: 7 }
	]);
});

it("lodash keeps lazy callbacks and curried placeholders", () => {
	const visited = [];
	const values = _([1, 2, 3, 4])
		.map((value) => {
			visited.push(value);
			return value * 3;
		})
		.filter((value) => value > 3)
		.take(2)
		.value();
	expect(values).toEqual([6, 9]);
	expect(visited).toEqual([1, 2, 3]);
	const join = _.curry((a, b, c) => [a, b, c]);
	expect(join(_, 2)(1)(3)).toEqual([1, 2, 3]);
});

it("lodash clones cyclic data and merges nested settings", () => {
	const source = { values: [1, 2] };
	source.self = source;
	const cloned = _.cloneDeep(source);
	expect(cloned).not.toBe(source);
	expect(cloned.self).toBe(cloned);
	cloned.values.push(3);
	expect(source.values).toEqual([1, 2]);
	expect(
		_.merge({}, { ui: { theme: "dark", size: 2 } }, { ui: { size: 3 } })
	).toEqual({ ui: { theme: "dark", size: 3 } });
});
