import fs from "fs";
import path from "path";

// Referenced so the worklet chunk exists, never added: the harness has no
// AudioContext here. Kept on a global, or a minimizer drops the reference.
const add = (globalThis.addWorklet = (context) =>
	context.audioWorklet.addModule(new URL("./worklet.js", import.meta.url)));

it("should keep the baked worklet url under an entry that sets no baseUri", () => {
	expect(typeof add).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "nobase.mjs"),
		"utf8"
	);

	// Another entry sets a baseUri, which this entry's worklet url never reads.
	expect(bundle).toMatch(
		/worklet import \*\/ "(?:\.\/)?worklet_js\.mjs", import\.meta\.url/
	);
});
