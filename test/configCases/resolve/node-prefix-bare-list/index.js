import path from "path";
import url from "url";
import tty from "tty";
import prefixedTty from "node:tty";
import * as events from "events";
import EventEmitter from "events/events.js";
import utilTypes from "util/types";
import prefixedUtilTypes from "node:util/types";

it("applies a node: alias list entry to the bare built-in", () => {
	expect(path).toBe("path-alias");
});

it("applies an exact node: alias list entry to the bare built-in", () => {
	expect(url).toBe("url-alias");
});

it("prefers an alias list entry written for the bare name", () => {
	expect(tty).toBe("tty-bare");
	expect(prefixedTty).toBe("tty-prefixed");
});

it("ignores the bare built-in only, not a package path under its name", () => {
	expect(Object.keys(events)).toEqual([]);
	// a path inside the npm package is no built-in, so the mapping leaves it alone
	expect(typeof EventEmitter).toBe("function");
});

it("keeps the first node: entry that covers a bare subpath", () => {
	// `node:util` maps `node:util/types` to the package before the later entry
	expect(prefixedUtilTypes).toBe("util-types-package");
	expect(utilTypes).toBe("util-types-package");
});
