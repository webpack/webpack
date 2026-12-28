import * as loose from "./read.js";
import * as strict from "./read.mjs";

// `require()` in this file reads the modules without any barrel.
const raw = {
	named: require("./targets/named"),
	flagged: require("./targets/flagged"),
	dynamic: require("./targets/dynamic"),
	redirect: require("./targets/redirect"),
	esm: require("./targets/esm"),
	strict: require("./targets/strict.mjs"),
	unwrapped: require("./targets/unwrapped.mjs"),
	json: require("./targets/data.json"),
	external: require("external")
};
raw.binding = raw.named;
raw.getter = raw.named;

for (const [name, read] of [
	["a loose", loose],
	["a strict", strict]
]) {
	it(`should get the raw exports a CommonJS barrel passes on from ${name} ES module`, () => {
		for (const key of Object.keys(raw)) {
			expect([key, read.values[key] === raw[key]]).toEqual([key, true]);
		}
	});

	it(`should read \`default\` of them from ${name} ES module`, () => {
		for (const key of Object.keys(raw)) {
			expect([key, read.defaults[key] === raw[key].default]).toEqual([
				key,
				true
			]);
		}
		expect(read.defaults.unwrapped).toBe("unwrapped default");
		for (const key of Object.keys(read.inner)) {
			expect([key, read.inner[key]]).toEqual([key, "inner"]);
		}
	});

	it(`should read other members of them from ${name} ES module`, () => {
		for (const key of Object.keys(read.namedMembers)) {
			expect([key, read.namedMembers[key]]).toEqual([
				key,
				key === "unwrapped" ? "unwrapped a" : "a"
			]);
		}
		expect(read.flags).toEqual({ flagged: true, dynamic: undefined });
	});

	it(`should destructure them from ${name} ES module`, () => {
		expect(read.destructured()).toEqual({
			namedDefault: raw.named.default,
			namedA: "a",
			flaggedDefault: raw.flagged.default,
			flaggedA: "a",
			jsonDefault: raw.json.default,
			jsonA: "a"
		});
	});

	it(`should call them from ${name} ES module`, () => {
		expect(read.calls).toEqual({
			func: "called",
			default: "default called",
			member: "a"
		});
	});

	it(`should read values without exports from ${name} ES module`, () => {
		expect(read.simple).toEqual({
			primitive: "primitive",
			length: 9,
			primitiveDefault: undefined,
			text: "text",
			style: "string"
		});
	});

	it(`should read a CommonJS barrel's own \`default\` from ${name} ES module`, () => {
		expect(read.viaDefault).toEqual({
			forms: read === loose ? raw.named : read.viaDefault.forms,
			member: "barrel a",
			default: raw.named,
			defaultDefault: raw.named.default
		});
		// a strict ES module ignores `__esModule`
		if (read === strict) {
			expect(read.viaDefault.forms.default).toBe(raw.named);
		}
	});

	it(`should read members a CommonJS barrel picked from ${name} ES module`, () => {
		expect(read.viaMembers).toEqual({
			namedDefault: raw.named.default,
			namedInner: "inner",
			namedInnerA: "default a",
			flaggedDefault: raw.flagged.default,
			dynamicDefault: raw.dynamic.default,
			jsonDefault: raw.json.default,
			jsonInner: "inner",
			unwrappedDefault: "unwrapped default"
		});
	});

	for (const barrel of ["loose", "strict"]) {
		it(`should read what a ${barrel} ES module barrel resolved from ${name} ES module`, () => {
			const values = read.viaEsm[barrel];
			const flagged = barrel === "strict" ? raw.flagged : raw.flagged.default;
			expect(values.named).toBe(raw.named);
			expect(values.namedDefault).toBe(raw.named.default);
			expect(values.namedA).toBe("a");
			expect(values.flagged).toBe(flagged);
			expect(values.flaggedDefault).toBe(flagged.default);
			expect(values.flaggedA).toBe("a");
			expect(values.dynamic).toBe(raw.dynamic);
			expect(values.redirect).toBe("a");
			expect(values.json).toBe(raw.json);
			expect(values.jsonDefault).toBe(raw.json.default);
			expect(values.text).toBe("text");
			expect(values.barrel).toBe("barrel a");
			expect(values.namespaceDefault).toBe(raw.named);
			expect(values.flaggedNamespaceDefault).toBe(flagged);
			expect(values.esmNamespaceDefault).toBe(raw.esm.default);
		});

		it(`should read a CommonJS barrel through a ${barrel} ES module barrel from ${name} ES module`, () => {
			const values = read.viaChain[barrel];
			expect(values.named).toBe(raw.named);
			expect(values.namedDefault).toBe(raw.named.default);
			expect(values.renamed).toBe(raw.flagged);
			expect(values.renamedDefault).toBe(raw.flagged.default);
			expect(values.jsonDefault).toBe(raw.json.default);
			expect(values.dynamicDefault).toBe(raw.dynamic.default);
			expect(values.memberDefault).toBe(raw.named.default);
			expect(values.memberInner).toBe("inner");
		});
	}
}

it("should skip the barrels where an import can read the value", () => {
	const { named, flagged, json, member } = require("./skipped.mjs");
	expect([named, flagged, json, member]).toEqual([
		"inner",
		"inner",
		"inner",
		"a"
	]);
	const hasBarrel = __STATS__.children[__STATS_I__].modules.some(
		(module) => module.name.includes("skipped-barrel.js") && !module.orphan
	);
	expect(hasBarrel).toBe(__STATS_I__ === 0);
});
