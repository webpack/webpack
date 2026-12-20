import { name } from "./shared.js";

// the entry still evaluates while it awaits the page, which imports shared.js
const page = await import(/* webpackChunkName: "page" */ "./page.js");

it("should not wait on itself when the entry awaits a lazy chunk", () => {
	expect(page.run()).toBe(name());
	const bailouts = __STATS__.modules
		.filter((module) => module.name === "./shared.js")
		.map((module) =>
			(module.optimizationBailout || []).filter((reason) =>
				reason.startsWith("Cross-chunk imports bailout: ")
			)
		)[0];
	expect(bailouts).toEqual([
		"Cross-chunk imports bailout: entry chunk awaits at its top level, so a chunk importing it would wait on it"
	]);
});
