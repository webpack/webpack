import { count, increment } from "./shared.js";
import { base } from "./paths.js";
import { viaOther } from "./initial/other.js";

const value = "entry value";

it("should share one instance of a module linked in the entry chunk", async () => {
	expect(increment()).toBe(1);
	expect(viaOther()).toBe(1);
	expect(base()).toBe("string");
	const page = await import(/* webpackChunkName: "page" */ "./page.js");
	// the page reads the entry's own binding, so the count carries over
	expect(page.run()).toEqual(["shared", 2, 2, "string", "shared value"]);
	expect(value).toBe("entry value");
	expect(count).toBe(2);
});

/**
 * Returns the cross-chunk imports bailouts stats report for a module.
 * @param {string} name the module name
 * @returns {string[]} the bailouts
 */
const getBailouts = (name) =>
	__STATS__.children[__STATS_I__].modules
		.filter((module) => module.name === name)
		.map((module) => (module.optimizationBailout || []).filter((reason) =>
			reason.startsWith("Cross-chunk imports bailout: ")
		))[0];

it("should link an entry chunk's modules other chunks import only by a URL beside the entry", () => {
	const prefix = "Cross-chunk imports bailout: ";
	const chunk = `${prefix}chunk holds the runtime or an entry`;
	const library = `${prefix}entry chunk exports a library, whose live bindings need the entry inlined`;
	expect(getBailouts("./shared.js")).toEqual(
		[
			[],
			[],
			[chunk],
			[chunk],
			[`${prefix}./initial/other.js imports it from another initial chunk`],
			[library]
		][__STATS_I__]
	);
	expect(getBailouts("./paths.js")).toEqual(
		[[], [], [chunk], [chunk], [], [library]][__STATS_I__]
	);
	if (__STATS_I__ < 2) {
		const fs = __non_webpack_require__("fs");
		const path = __non_webpack_require__("path");
		const page = fs.readFileSync(
			path.join(__dirname, `page-${__STATS_I__}.chunk.mjs`),
			"utf-8"
		);
		expect(page).toMatch(
			new RegExp(
				`import\\s*\\{[^}]+\\}\\s*from\\s*["'\`]\\./bundle${__STATS_I__}\\.mjs["'\`]`
			)
		);
		// a minimizer reprints the import
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(page).toMatch(
				new RegExp(`^import \\{ .* \\} from "\\./bundle${__STATS_I__}\\.mjs";$`, "m")
			);
		}
	}
});
