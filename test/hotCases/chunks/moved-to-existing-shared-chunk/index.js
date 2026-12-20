import store from "./store";
import "./a";

it("should keep running a module that moved into an already loaded shared chunk", (done) => {
	expect(store.value).toBe("m");
	expect(store.runs).toBe(1);
	NEXT(
		require("../../update")(done, true, () => {
			expect(store.value).toBe("m");
			expect(store.runs).toBe(1);
			NEXT(
				require("../../update")(done, true, () => {
					expect(store.value).toBe("updated");
					expect(store.runs).toBe(2);
					done();
				})
			);
		})
	);
});
