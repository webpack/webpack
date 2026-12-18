import fs from "fs";
import fsPromises from "fs/promises";
import path from "path";
import prefixedPath from "node:path";
import url from "url";
import * as zlib from "zlib";
import * as streamPromises from "stream/promises";
import * as prefixedStreamPromises from "node:stream/promises";
import tty from "tty";
import prefixedTty from "node:tty";
import os from "os";
import events from "events";
import querystring from "querystring";

it("applies a node: alias to the bare built-in", () => {
	expect(fs).toBe("fs-shim");
	expect(path).toBe("path-alias");
	expect(prefixedPath).toBe("path-alias");
});

it("applies a node: alias to a subpath of the bare built-in", () => {
	expect(fsPromises).toBe("fs-shim/promises");
});

it("applies an exact node: alias to the bare built-in", () => {
	expect(url).toBe("url-alias");
});

it("ignores the bare built-in when the node: alias is false", () => {
	expect(Object.keys(zlib)).toEqual([]);
});

it("keeps the first node: entry that covers a bare subpath", () => {
	expect(Object.keys(streamPromises)).toEqual([]);
	expect(Object.keys(prefixedStreamPromises)).toEqual([]);
});

it("prefers an alias written for the bare name", () => {
	expect(tty).toBe("tty-bare");
	expect(prefixedTty).toBe("tty-prefixed");
});

it("applies a node: alias from byDependency to the bare built-in", () => {
	expect(os).toBe("os-alias");
});

it("uses a node: fallback only when the bare request does not resolve", () => {
	// the `events` package in node_modules resolves first
	expect(typeof events).toBe("function");
	expect(querystring).toBe("querystring-alias");
});
