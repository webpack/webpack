import JSON5 from "json5";

it("json5 reads configuration comments and special numbers", () => {
	const value = JSON5.parse(
		"{ // config\n name: 'app', ports: [80, 443,], limit: Infinity, negative: -0 }"
	);
	expect(value.name).toBe("app");
	expect(value.ports).toEqual([80, 443]);
	expect(value.limit).toBe(Infinity);
	expect(Object.is(value.negative, -0)).toBe(true);
	expect(() => JSON5.parse("{broken:")).toThrow(SyntaxError);
});

it("json5 applies revivers and replacers in nested data", () => {
	const seen = [];
	const value = JSON5.parse("{a: 2, nested: {b: 3}}", (key, item) => {
		seen.push(key);
		return typeof item === "number" ? item * 2 : item;
	});
	expect(value).toEqual({ a: 4, nested: { b: 6 } });
	expect(seen).toEqual(["a", "b", "nested", ""]);
	const printed = JSON5.stringify(value, (key, item) =>
		key === "a" ? undefined : item
	);
	expect(JSON5.parse(printed)).toEqual({ nested: { b: 6 } });
});
