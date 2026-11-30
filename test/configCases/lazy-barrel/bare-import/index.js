import "./lib";
import "./lib/shared.js";
// eslint-disable-next-line no-unused-vars
import { unread } from "./lib/unread.js";
import { a } from "./lib/a.js";
import "./pure.js";
import "./lib/file.custom";

const stats = __STATS__.children[__STATS_I__];

/**
 * @param {string} name the module name in the stats
 * @returns {boolean} true when a chunk contains the module
 */
const isBundled = (name) =>
	stats.modules.some(
		(module) => module.name === name && module.chunks.length > 0
	);

it("should evaluate a module whose bare import is skipped", () => {
	expect(a()).toBe("a shared");
});

it("should bundle a module a bare import and a named import both reach", () => {
	expect(isBundled("./lib/shared.js")).toBe(true);
});

it("should not bundle a side-effect-free module only bare imports reach", () => {
	expect(isBundled("./lib/index.js")).toBe(false);
	expect(isBundled("./lib/dep-a.js")).toBe(false);
	expect(isBundled("./lib/dep-pure.js")).toBe(false);
});

it("should keep a module free of side effects when its bare import is skipped", () => {
	expect(isBundled("./pure.js")).toBe(stats.name !== "production");
});

it("should emit the file of a side-effect-free module only a bare import reaches", () => {
	expect(isBundled("./lib/file.custom")).toBe(true);
	expect(stats.assets.some((asset) => asset.name === "file.txt")).toBe(true);
});
