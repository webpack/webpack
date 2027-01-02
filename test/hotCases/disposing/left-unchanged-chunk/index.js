import a from "./a";
import { state } from "./counter";

it("should dispose a module that leaves a chunk after an update that kept its modules", (done) => {
	expect(a).toBe("a0-b");
	let step = 0;
	module.hot.accept("./a", () => {
		step++;
		switch (step) {
			case 1:
				expect(a).toBe("a1-b");
				expect(state.disposed).toBe(0);
				break;
			case 2:
				expect(a).toBe("a2");
				expect(state.disposed).toBe(1);
				break;
			case 3:
				expect(a).toBe("a3-b");
				expect(state.disposed).toBe(1);
				done();
				return;
		}
		NEXT(require("../../update")(done));
	});
	NEXT(require("../../update")(done));
});
