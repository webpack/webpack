import store from "./store";
import "./a";

it("should run a module that moved into an already loaded shared chunk once per edit", (done) => {
	expect(store.value).toBe("m");
	expect(store.runs).toBe(1);
	NEXT(
		require("../../update")(done, true, () => {
			expect(store.value).toBe("m");
			const runs = store.runs;
			NEXT(
				require("../../update")(done, true, () => {
					expect(store.value).toBe("updated");
					expect(store.runs).toBe(runs + 1);
					done();
				})
			);
		})
	);
});
