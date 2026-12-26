import { a } from "./a";

// an edit moving the import shifts its async block
it("should run the edited code with the reused chunks", () => {
	expect(a).toBe(Number(WATCH_STEP));
	return import(/* webpackChunkName: "lazy" */ "./lazy").then(
		({ default: lazy }) => {
			expect(lazy).toBe(`lazy ${WATCH_STEP < 2 ? 0 : 2}`);
		}
	);
});
