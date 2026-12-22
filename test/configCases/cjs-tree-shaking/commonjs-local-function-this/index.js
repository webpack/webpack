import alias from "./alias.cjs";
import assigned from "./assigned.cjs";
import * as barrel from "./barrel.js";
import expression from "./expression.cjs";
import * as flagged from "./flagged.cjs";
import shorthand from "./shorthand.cjs";
import unbound, { run } from "./unbound.cjs";
import written from "./written.cjs";

it("should keep exports an exported local function reads through this", () => {
	expect(shorthand.describe()).toBe("v1.2.3");
	expect(assigned.describe()).toBe("v1.2.3");
	expect(expression.describe()).toBe("v1.2.3");
	expect(written.describe()).toBe("v1.2.3");
	expect(alias.describeAlias()).toBe("v1.2.3");
});

it("should keep them for a call on a namespace object", () => {
	expect(flagged.describe()).toBe("v1.2.3");
	expect(barrel.describe()).toBe("v1.2.3");
});

it("should keep them for a call on a required module", () => {
	expect(require("./member.cjs").describe()).toBe("v1.2.3");
	const required = require("./named.cjs");
	expect(required.describe()).toBe("v1.2.3");
});

it("should keep them for a call on a dynamically imported module", async () => {
	const imported = await import("./imported.cjs");
	expect(imported.default.describe()).toBe("v1.2.3");
});

it("should still drop unused exports when no call binds this to them", () => {
	expect(new unbound.Point().x).toBe(1);
	expect(typeof run()).toBe("string");
	expect(unbound.free()).toBe("free");
	expect(unbound.usedExports).not.toContain("unused");
});
