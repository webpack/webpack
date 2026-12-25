import update from "../../update.esm";
import store from "./store";
import "./entry";

it("should catch up when a newer build swapped a module of the chunk for another", (done) => {
	// Build two updates before applying the first, so its import() finds the
	// second build's chunk on disk; it holds as many modules as the first.
	NEXT((err) => {
		if (err) return done(err);
		NEXT(
			update(done, true, () => {
				store.pending.then(() => {
					expect(store.value).toBe(2);
					done();
				}, done);
			})
		);
	});
});
