import value from "./value";

it("should name the stylesheet the current build emitted", () => {
	expect(value).toBe(+WATCH_STEP);
	// Files of earlier steps stay on disk, so ask the build what it emitted.
	const stats = STATS_JSON.children.find((child) => child.name === NAME);
	const emitted = stats.assets
		.map((asset) => asset.name)
		.filter((name) => /^lazy.*\.css$/.test(name));
	expect(emitted).toHaveLength(1);
	expect(__webpack_require__.miniCssF("lazy")).toBe(emitted[0]);
});

export const load = () => import(/* webpackChunkName: "lazy" */ "./lazy.css");
