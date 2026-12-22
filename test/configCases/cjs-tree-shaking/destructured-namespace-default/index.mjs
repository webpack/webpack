import * as whole from "./whole.cjs";
import * as assigned from "./assigned.cjs";
import * as nested from "./nested.cjs";
import * as flagged from "./flagged.cjs";
import * as dynamic from "./dynamic.cjs";
import * as data from "./data.json";
import * as nestedData from "./nested.json";
import { read } from "./sloppy.js";
import * as esm from "./esm.mjs";
import { barrel } from "./barrel.mjs";

it("should keep the exports of a CommonJS module whose default is destructured", () => {
	const { default: lib } = whole;
	expect(lib.greet("Ann")).toBe("hi Ann");
	const { default: assignedLib } = assigned;
	expect(assignedLib.greet("Ann")).toBe("hi Ann");
	const { default: barrelLib } = barrel;
	expect(barrelLib.greet("Ann")).toBe("hi Ann");
});

it("should keep the values of a JSON module whose default is destructured", () => {
	const { default: json } = data;
	expect(json).toEqual({ greet: "hi", other: "other" });
});

it("should reference only the properties destructured from the default", () => {
	const {
		default: {
			longNamedGreeting,
			longNamedObject: { inner }
		},
		longNamedSibling
	} = nested;
	expect(longNamedGreeting("Ann")).toBe("hi Ann");
	expect(inner).toBe("inner");
	expect(longNamedSibling).toBe("sibling");
	const {
		default: { usedExports }
	} = nested;
	expect(usedExports).not.toContain("unused");
	const {
		default: {
			longNamedGreeting: greeting,
			longNamedObject: { inner: jsonInner }
		}
	} = nestedData;
	expect(greeting).toBe("hi");
	expect(jsonInner).toBe("inner");
});

it("should read the exports object of a flagged module in a strict ES module", () => {
	const { default: lib } = flagged;
	expect(lib.default).toBe("default");
	expect(lib.other).toBe("other");
	const { default: dynamicLib } = dynamic;
	expect(dynamicLib.default).toBe("default");
	expect(dynamicLib.other).toBe("other");
});

it("should still read the default export of an ES module", () => {
	const { default: value, usedExports } = esm;
	expect(value).toBe("default");
	expect(usedExports).toEqual(["default", "usedExports"]);
});

it("should read the default of a possibly flagged module in a sloppy importer", () => {
	expect(read()).toBe("default");
});
