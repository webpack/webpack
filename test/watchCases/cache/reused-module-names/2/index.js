import { id } from "./a";
import { id as idB } from "./b";

// Only this module changed, so the names of the last build are given again.
it("should give the same modules the same names again", () => {
	expect(id).toBe("./a.js");
	expect(idB).toBe("./b.js");
	expect(__webpack_module__.id).toBe("./index.js");
});
