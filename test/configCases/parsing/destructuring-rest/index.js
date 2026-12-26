import data from "./data.json";
import * as assigned from "./module.js?assigned";
import * as computed from "./module.js?computed";
import * as declared from "./module.js?declared";
import * as listed from "./module.js?listed";
import * as three from "./module.js?three";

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
	await import(`./${name}.js`).then(({ a, ...rest }) => {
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
