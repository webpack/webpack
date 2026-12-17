import "./a.js";
import "./m.js";
import { readP } from "./b.js";
import { readQ } from "./n.js";
import { fromX } from "./x.js";
import { fromY } from "./y.js";

it("should wait for the cycle in a runtime that uses every edge", () => {
	expect(fromX).toBe("at");
	expect(readP()).toBe("at");
	expect(readQ()).toBe("q");
	// `y.js` is in the cycle here and runs before `m.js`, as in Node.js.
	expect(fromY).toBe("uninitialized");
});
