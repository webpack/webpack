import "./a.js";
import "./m.js";
import { fromX } from "./x.js";
import { fromY } from "./y.js";

it("should wait only for the cycle members this runtime loads", () => {
	// `p.js` is in the cycle only through an import this runtime does not use,
	// so this runtime never loads it and must not wait for it.
	expect(fromX).toBe("at");
	// `y.js` is in the cycle only through such an import too, so here it is an
	// outside importer and waits for the cycle.
	expect(fromY).toBe("mt");
});
