import { seen } from "./shared/effects.js";

it("runs a module in an init function whose scopes a parse read", async () => {
	const page2 = await import(/* webpackChunkName: "page-2" */ "./page-2.js");
	const page1 = await import(/* webpackChunkName: "page-1" */ "./page-1.js");
	expect(page2.run()).toEqual(["d", 1]);
	expect(page1.run()).toEqual([2, "d"]);
	expect(seen.slice().sort()).toEqual(["c", "d"]);
});
