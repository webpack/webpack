import fs from "fs";
import * as ns from "./barrel";
import { hasFormat, hasParse } from "./cycle-barrel";
import {
	hasAdded,
	hasMissing,
	ownHasAdded,
	ownHasMissing
} from "./extended";
import * as externalNs from "./external-barrel";
import * as keysNs from "./keys-barrel";
import { lateHasFormat, lateHasParse } from "./late-target";
import { movedHasParse, read, value } from "./moved";
import { nested } from "./namespace-barrel";
import * as outerNs from "./outer-barrel";
import * as strictNs from "./strict-barrel";
import * as twiceNs from "./twice-barrel";

it("should not find an export the CommonJS module lacks at runtime", () => {
	expect("format" in ns ? ns.format() : "fallback").toBe("fallback");
	expect("format" in nested).toBe(false);
});

it("should find an export the CommonJS module has at runtime", () => {
	expect("parse" in ns ? ns.parse() : "fallback").toBe("parsed");
	expect("parse" in nested).toBe(true);
});

it("should check exports through a chain of export stars", () => {
	expect("format" in outerNs).toBe(false);
	expect("parse" in outerNs).toBe(true);
	expect("own" in outerNs).toBe(true);
});

it("should check exports of a wrapped CommonJS module", () => {
	expect("format" in strictNs).toBe(false);
	expect("parse" in strictNs ? strictNs.parse() : "fallback").toBe(
		"strict parsed"
	);
});

it("should find an export the inner barrel is known to have", () => {
	expect("own" in twiceNs).toBe(true);
	expect("parse" in twiceNs).toBe(true);
	expect("format" in twiceNs).toBe(false);
});

it("should find an export during an import cycle once its module has run", () => {
	expect(hasParse).toBe(true);
	expect(hasFormat).toBe(false);
});

it("should check a barrel that runs before the module it re-exports", () => {
	expect(lateHasParse).toBe(true);
	expect(lateHasFormat).toBe(false);
});

it("should find an export added before the export star runs", () => {
	expect([hasAdded, ownHasAdded]).toEqual([true, true]);
	expect([hasMissing, ownHasMissing]).toEqual([false, false]);
});

it("should check at the same place when a later import moves a module", () => {
	expect(movedHasParse).toBe(true);
	expect([read(), value]).toEqual([1, 1]);
});

it("should find an export of a re-exported external", () => {
	expect("readFileSync" in externalNs).toBe(true);
	expect("own" in externalNs).toBe(true);
});

it("should not list an export that is only read", () => {
	expect(keysNs.format).toBe(undefined);
	expect(Object.keys(keysNs).sort()).toEqual(["own", "parse"]);
});

it("should keep the barrels hoisted", () => {
	const source = fs.readFileSync(__filename, "utf8");
	// joined at runtime, so this file's own text can't satisfy the match
	const marker = (name) => ["NAMESPACE", `OBJECT: ./${name}.js`].join(" ");
	expect(source).toContain(marker("barrel"));
	expect(source).toContain(marker("outer-barrel"));
	expect(source).toContain(marker("strict-barrel"));
	expect(source).toContain(marker("keys-barrel"));
	expect(source).toContain(marker("cycle-barrel"));
	expect(source).toContain(marker("late-barrel"));
	expect(source).toContain(marker("extended/barrel"));
	expect(source).toContain(marker("extended/own-barrel"));
	expect(source).toContain(marker("moved/barrel"));
});
