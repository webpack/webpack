import { a } from "./a";

it("should run the edited code with the reused chunks", () => {
	expect(a).toBe(Number(WATCH_STEP));
	return import(/* webpackChunkName: "lazy" */ "./lazy").then(
		({ default: lazy }) => {
			expect(lazy).toBe(`lazy ${WATCH_STEP < 2 ? 0 : 2}`);
		}
	);
});
