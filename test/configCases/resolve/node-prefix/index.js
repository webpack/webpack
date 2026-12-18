import * as fs from "node:fs";
import os from "node:os";
import path from "node:path";

it("ignores a node: built-in aliased to false", () => {
	expect(Object.keys(fs)).toEqual([]);
});

it("resolves a node: built-in through resolve.alias", () => {
	expect(os).toBe("os-alias");
});

it("resolves a node: built-in through resolve.fallback", () => {
	expect(path).toBe("path-fallback");
});

it("keeps the scheme error for a node: built-in no option maps", () => {
	expect(() => require("node:util")).toThrow(/Unhandled scheme/);
});

it("keeps the scheme error for a node: request that is no built-in", () => {
	expect(() => require("node:not-a-built-in")).toThrow(/Unhandled scheme/);
});
