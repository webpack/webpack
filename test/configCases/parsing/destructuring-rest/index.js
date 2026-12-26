import data from "./data.json";
import * as assigned from "./module.js?assigned";
import * as computed from "./module.js?computed";
import * as declared from "./module.js?declared";
import * as listed from "./module.js?listed";
import * as nested from "./nested.js";
import * as three from "./module.js?three";
import * as waited from "./module.js?waited";
import { space } from "./nested.js?space";
import defer * as deferred from "./deferred.js";

const key = (name) => name;

it("should keep every export a `then` callback takes with a rest element", async () => {
	await import("./module.js?rest").then(({ a, ...rest }) => {
		expect(a).toBe("a");
		expect(rest).toMatchObject({ b: "b", c: "c" });
	});
	await import("./module.js?function").then(function ({ a, ...rest }) {
		expect(a).toBe("a");
		expect(rest).toMatchObject({ b: "b", c: "c" });
	});
	await import("./common.js").then(({ a, ...rest }) => {
		expect(a).toBe("a");
		expect(rest).toMatchObject({ b: "b", c: "c" });
	});
	const name = key("module");
	await import(/* webpackInclude: /module\.js$/ */ `./${name}.js`).then(({ a, ...rest }) => {
		expect(a).toBe("a");
		expect(rest).toMatchObject({ b: "b", c: "c" });
	});
});

it("should keep every export a `then` callback takes with an unknown key", async () => {
	await import("./module.js?key").then(({ a, [key("b")]: value }) => {
		expect(a).toBe("a");
		expect(value).toBe("b");
	});
});

it("should keep only the exports a `then` callback lists", async () => {
	await import("./module.js?then").then(({ a, usedExports }) => {
		expect(a).toBe("a");
		expect(usedExports).toEqual(["a", "usedExports"]);
	});
});

it("should keep every export when one of chained patterns has a rest element", async () => {
	let a;
	let b;
	let c;
	let rest;
	({ a, ...rest } = { b } = assigned);
	expect([a, b]).toEqual(["a", "b"]);
	expect(rest).toMatchObject({ b: "b", c: "c" });

	const { a: first, ...others } = ({ b } = declared);
	expect(first).toBe("a");
	expect(others).toMatchObject({ b: "b", c: "c" });

	({ c } = { a, ...rest } = { b } = three);
	expect([a, b, c]).toEqual(["a", "b", "c"]);
	expect(rest).toMatchObject({ b: "b", c: "c" });

	({ a, ...rest } = { b } = data);
	expect(a).toBe("a");
	expect(rest).toEqual({ b: "b", c: "c" });

	({ a, ...rest } = { b } = await import("./module.js?awaited"));
	expect(a).toBe("a");
	expect(rest).toMatchObject({ b: "b", c: "c" });
});

it("should keep every export when one of chained patterns has an unknown key", () => {
	let a;
	let b;
	let c;
	({ a, [key("c")]: c } = { b } = computed);
	expect([a, b, c]).toEqual(["a", "b", "c"]);
});

it("should keep only the exports chained patterns list", () => {
	let a;
	let usedExports;
	({ a } = { usedExports } = listed);
	expect(a).toBe("a");
	expect(usedExports).toEqual(["a", "usedExports"]);
});

it("should keep every export of a chain with an inner `await`", async () => {
	let a;
	let b;
	let rest;
	({ a, ...rest } = await ({ b } = waited));
	expect([a, b]).toEqual(["a", "b"]);
	expect(rest).toMatchObject({ b: "b", c: "c" });
});

it("should keep every export of a chain over any kind of module", async () => {
	let a;
	let b;
	let rest;
	({ a, ...rest } = { b } = require("./common.js?chained"));
	expect([a, b, rest.c]).toEqual(["a", "b", "c"]);

	({ a, ...rest } = { b } = require("./common.js?member").object);
	expect([a, b, rest.c]).toEqual(["a", "b", "c"]);

	({ a, ...rest } = { b } = space);
	expect([a, b, rest.c]).toEqual(["a", "b", "c"]);

	({ a, ...rest } = { b } = deferred);
	expect([a, b, rest.c]).toEqual(["a", "b", "c"]);

	({ a, ...rest } = { b } = PROVIDED);
	expect([a, b, rest.c]).toEqual(["a", "b", "c"]);

	expect(require("./own.js").read).toEqual(["a", "b", "c"]);
});

it("should keep every key a nested pattern takes with a rest element", async () => {
	let a;
	let b;
	let rest;
	let first;
	let others;
	({
		object: { a, ...rest },
		list: [first, ...others]
	} = { object: { b } } = nested);
	expect([a, b, first]).toEqual(["a", "b", "a"]);
	expect(rest).toEqual({ b: "b", c: "c" });
	expect(others).toEqual(["b", "c"]);

	await import("./nested.js?then").then(
		({ object: { a, ...rest }, list: [first, ...others] }) => {
			expect([a, first]).toEqual(["a", "a"]);
			expect(rest).toEqual({ b: "b", c: "c" });
			expect(others).toEqual(["b", "c"]);
		}
	);
});

it("should keep every export of a destructured namespace", async () => {
	let a;
	let b;
	let rest;
	const { space: awaited } = await import("./nested.js?awaited");
	({ a, ...rest } = { b } = awaited);
	expect([a, b, rest.c]).toEqual(["a", "b", "c"]);

	await import("./nested.js?callback").then(({ space: taken }) => {
		({ a, ...rest } = { b } = taken);
		expect([a, b, rest.c]).toEqual(["a", "b", "c"]);
	});
});

it("should keep every property of a chain over `import.meta`", () => {
	let url;
	let same;
	let rest;
	({ url, ...rest } = { url: same } = import.meta);
	expect(url).toBe(same);
	expect(Object.keys(rest)).toContain("webpack");
});

it("should follow `webpackExports` where a pattern can read any export", async () => {
	// no warning tells to remove the comment, only it narrows the exports
	const used = [true, false, false];
	await import(
		/* webpackExports: ["a", "usedExports"] */ "./declared.js?then"
	).then(({ usedExports, ...rest }) => {
		expect(usedExports).toEqual(used);
		expect(rest.a).toBe("a");
	});
	await import(
		/* webpackExports: ["a", "usedExports"] */ "./declared.js?key"
	).then(({ [key("a")]: a, usedExports }) => {
		expect(usedExports).toEqual(used);
		expect(a).toBe("a");
	});
	const { usedExports, ...rest } = await import(
		/* webpackExports: ["a", "usedExports"] */ "./declared.js?await"
	);
	expect(usedExports).toEqual(used);
	expect(rest.a).toBe("a");
});
