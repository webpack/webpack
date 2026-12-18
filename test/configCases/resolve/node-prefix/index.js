import * as fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as nodeTest from "node:test";
import events from "node:events";
import v8 from "node:v8";

it("ignores a node: built-in aliased to false", () => {
	expect(Object.keys(fs)).toEqual([]);
});

it("resolves a node: built-in through resolve.alias", () => {
	expect(os).toBe("os-alias");
});

it("resolves a node: built-in through resolve.fallback", () => {
	expect(path).toBe("path-fallback");
});

it("resolves a node:-only built-in through resolve.alias", () => {
	expect(Object.keys(nodeTest)).toEqual([]);
});

it("resolves a node: built-in through an exact resolve.alias", () => {
	expect(events).toBe("events-alias");
});

it("resolves a node: built-in through a wildcard resolve.alias", () => {
	expect(v8).toBe("v8-alias");
});

it("reports the resolve error of an alias to a missing file", () => {
	expect(() => require("node:crypto")).toThrow(/Cannot find module 'node:crypto'/);
});

it("keeps the scheme error for a node: built-in no option maps", () => {
	expect(() => require("node:util")).toThrow(/Unhandled scheme/);
});

it("keeps the scheme error for a node: request that is no built-in", () => {
	expect(() => require("node:not-a-built-in")).toThrow(/Unhandled scheme/);
});
