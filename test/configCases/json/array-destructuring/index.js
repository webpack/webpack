import data from "./data.json";

// joined at runtime, so this source doesn't embed the markers it looks for
const join = (...parts) => parts.join("-");

it("should keep a JSON array iterable when destructured after holes", () => {
	const {
		holes: [, , , x]
	} = data;
	expect(x).toBe("kept-hole");
});

it("should keep a JSON array iterable when an element pattern is empty", () => {
	expect(() => {
		const {
			empty: [, , , {}]
		} = data;
	}).not.toThrow();
});

it("should keep a JSON array iterable when its length is read too", () => {
	const {
		long: [x],
		long: { length }
	} = data;
	expect(x).toBe(0);
	expect(length).toBe(20);
});

it("should keep a nested JSON array iterable when destructured", () => {
	const {
		nested: {
			list: [first]
		}
	} = data;
	expect(first).toBe("kept-first");
});

it("should keep a JSON array iterable when an element pattern is an object", () => {
	const {
		inner: [{ a }]
	} = data;
	expect(a).toBe("kept-a");
});

it("should keep a required JSON array iterable when destructured", () => {
	const {
		holes: [, y]
	} = require("./data.json?cjs");
	expect(y).toBe(2);
});

it("should still drop unused elements of a destructured JSON array", () => {
	const content = require("fs").readFileSync(__filename, "utf-8");
	expect(content.includes(join("UNUSED", "second"))).toBe(false);
	expect(content.includes(join("UNUSED", "b"))).toBe(false);
});
