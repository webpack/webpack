import * as library from "./library.mjs";
import * as reexport from "./reexport.mjs";

// Build expectations in pieces so the fill pass cannot rewrite them too.
const prefix = "@@" + "webpack";

it("should preserve library export names that spell reserved names", () => {
	expect({ ...library }).toEqual({
		[`${prefix}FullHash@@`]: 42,
		[`${prefix}FullHash-8@@`]: 42,
		[`./${prefix}AnalyzableChunk:W1sibGl0ZXJhbCIsIngiXV0@@`]: 42,
		[`quoted"${prefix}FullHash@@`]: 42,
		ordinary: 42
	});
});

it("should preserve imported and exported names in a native re-export", () => {
	expect({ ...reexport }).toEqual({
		[`${prefix}FullHash-4@@`]: 42,
		copy: 42
	});
});
