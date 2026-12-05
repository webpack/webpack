import update from "../../update.esm";
import store from "./store";
import "./a";

it("should keep running a module that moved into an already loaded shared chunk", (done) => {
	expect(store.value).toBe("m");
	expect(store.runs).toBe(1);
	NEXT(
		update(done, true, () => {
			expect(store.value).toBe("m");
			expect(store.runs).toBe(1);
			NEXT(
				update(done, true, () => {
					expect(store.value).toBe("updated");
					expect(store.runs).toBe(2);
					done();
				})
			);
		})
	);
});
