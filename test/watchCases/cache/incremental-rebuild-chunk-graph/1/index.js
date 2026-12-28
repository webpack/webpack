import { a } from "./a";

// move the import and change its request without changing the resolved module
it("should run the edited code with the reused chunks", () => {
	expect(a).toBe(Number(WATCH_STEP));
	return import(/* webpackChunkName: "lazy" */ "./lazy.js").then(
		({ default: lazy }) => {
			expect(lazy).toBe(`lazy ${WATCH_STEP < 2 ? 0 : 2}`);
		}
	);
});
