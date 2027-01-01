import path from "path";
import * as a from "./a.js";
import * as b from "./b.mjs";

const bundle = path.join(
	__STATS__.children[__STATS_I__].outputPath,
	`bundle${__STATS_I__}.${FORMAT === "esm" ? "mjs" : "js"}`
);

it(`should destructure import.meta in .js and .mjs modules (${VALUE}, ${FORMAT})`, () => {
	if (VALUE === "true") {
		// relative to the compiler's context
		expect({ ...a }).toEqual({ dirname: "", filename: "a.js" });
		expect({ ...b }).toEqual({ dirname: "", filename: "b.mjs" });
	} else if (VALUE === "warn-mock") {
		expect({ ...a }).toEqual({ dirname: "/", filename: "/index.js" });
		expect({ ...b }).toEqual({ dirname: "/", filename: "/index.js" });
	} else {
		expect({ ...a }).toEqual({
			dirname: path.dirname(bundle),
			filename: bundle
		});
		expect({ ...b }).toEqual({ ...a });
	}
});
