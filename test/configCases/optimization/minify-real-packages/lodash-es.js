import {
	flow,
	groupBy,
	mapValues,
	orderBy,
	partial,
	sumBy,
	uniqBy
} from "lodash-es";

it("lodash-es composes a deduplicated sales report", () => {
	const sales = [
		{ id: 1, team: "a", amount: 4 },
		{ id: 2, team: "b", amount: 3 },
		{ id: 1, team: "a", amount: 4 },
		{ id: 3, team: "a", amount: 6 }
	];
	const report = flow(
		(items) => uniqBy(items, "id"),
		(items) => groupBy(items, "team"),
		(groups) => mapValues(groups, (items) => sumBy(items, "amount"))
	);
	expect(report(sales)).toEqual({ a: 10, b: 3 });
	expect(
		orderBy(sales, ["amount", "id"], ["desc", "asc"]).map((x) => x.id)
	).toEqual([3, 1, 1, 2]);
	expect(
		partial(
			(a, b, c) => `${a}/${b}/${c}`,
			"api",
			partial.placeholder,
			7
		)("users")
	).toBe("api/users/7");
});
