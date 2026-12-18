import def, {
	namedObj,
	assignObj,
	prim,
	nullVal,
	memberObj,
	nestedObj,
	deepObj,
	arrObj,
	holeArrObj,
	unusedUsed
} from "./module";
import * as ns from "./ns-module";
import * as emptyNs from "./empty-ns-module";
import { isUnused as emptyNsUnused } from "./empty-ns-module";
import { inner } from "./reexport-ns";
import { exportsInfo as innerExportsInfo } from "./inner-module";
import { obj as cjsObj } from "./cjs-module";
import data from "./data.json";
import dataMember from "./data.json?member";
import dataEmpty from "./data.json?empty";
import dataNull from "./data-null.json";

it("keeps named, default, and member ESM exports in empty destructuring", () => {
	expect(() => {
		const {} = namedObj;
		({} = assignObj);
		const {} = prim;
		const {} = def;
		const {} = memberObj.nested;
		const {} = cjsObj;
	}).not.toThrow();

	expect(() => {
		const {} = nullVal;
	}).toThrow(TypeError);

	expect(unusedUsed).toBe(false);
});

it("keeps exports referenced through nested empty object and array patterns", () => {
	expect(() => {
		const { a: {} } = nestedObj;
		const {
			a: { b: {} }
		} = deepObj;
		const { arr: [] } = arrObj;
		const { arr: [,] } = holeArrObj;
	}).not.toThrow();
});

it("keeps namespace exports in nested empty patterns while tree-shaking unused ones", () => {
	const { kept: {}, primInPattern: {}, keptArr: [], sibling } = ns;

	expect(sibling).toBe(2);
	expect(ns.exportsInfo).toEqual({
		kept: true,
		primInPattern: true,
		keptArr: true,
		sibling: true,
		unused: false
	});
});

it("preserves tree-shaking for top-level empty destructuring of a namespace import", () => {
	expect(() => {
		const {} = emptyNs;
	}).not.toThrow();

	expect(emptyNsUnused).toBe(true);
});

it("keeps and mangles re-exported namespace keys in nested empty destructuring", () => {
	expect(() => {
		const { x: {} } = inner;
	}).not.toThrow();

	expect(innerExportsInfo).toEqual({
		x: true,
		unused: false
	});
});

it("keeps exports in CommonJS require with nested empty destructuring", () => {
	let reqUnused;
	expect(() => {
		const { obj: {}, arr: [], unusedUsed: u } = require("./req-module");
		reqUnused = u;
		const reqMod = require("./req-module?bound");
		const { obj: {} } = reqMod;
	}).not.toThrow();

	expect(reqUnused).toBe(false);
});

it("keeps exports in dynamic import with nested empty destructuring", async () => {
	const { obj: {}, arr: [], otherUsed } = await import("./dyn-module");
	expect(otherUsed).toBe(false);

	const dynMod = await import("./dyn-module?bound");
	const { obj: {} } = dynMod;
	let thenRan = false;
	await import("./dyn-module?then").then(({ obj: {} }) => {
		thenRan = true;
	});

	expect(thenRan).toBe(true);
});

it("keeps JSON properties in nested and member empty destructuring", () => {
	expect(() => {
		const { a: {} } = data;
		const {} = dataMember.a;
		const {} = dataEmpty;
	}).not.toThrow();

	expect(() => {
		const {} = dataNull;
	}).toThrow(TypeError);
});
