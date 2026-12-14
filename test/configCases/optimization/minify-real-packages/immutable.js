import { fromJS, List, Map, OrderedMap, Record, Set } from "immutable";

it("immutable updates nested state with structural sharing", () => {
	const original = fromJS({
		users: [{ name: "Ada", score: 2 }],
		settings: { theme: "dark" }
	});
	const changed = original.updateIn(
		["users", 0, "score"],
		(score) => score + 3
	);
	expect(original.getIn(["users", 0, "score"])).toBe(2);
	expect(changed.getIn(["users", 0, "score"])).toBe(5);
	expect(changed.get("settings")).toBe(original.get("settings"));
	expect(changed.toJS()).toEqual({
		users: [{ name: "Ada", score: 5 }],
		settings: { theme: "dark" }
	});
});

it("immutable preserves ordered keys, value equality and record defaults", () => {
	const ordered = OrderedMap([
		["b", 2],
		["a", 1]
	]).set("b", 3);
	expect(ordered.entrySeq().toArray()).toEqual([
		["b", 3],
		["a", 1]
	]);
	expect(Set([Map({ id: 1 }), Map({ id: 1 })]).size).toBe(1);
	const Invoice = Record({ total: 0, paid: false });
	expect(new Invoice({ total: 12 }).set("paid", true).toJS()).toEqual({
		total: 12,
		paid: true
	});
	expect(
		List([1, 2, 3])
			.map((value) => value * 2)
			.filter((value) => value > 2)
			.toArray()
	).toEqual([4, 6]);
});
