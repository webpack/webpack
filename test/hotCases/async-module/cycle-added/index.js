import load from "./load";
import update from "../../update.esm.js";

import.meta.webpackHot.accept("./load");

it("should report the error of an async cycle a hot update adds", async () => {
	expect((await load()).value).toBe("initial");
	const asyncModule = __webpack_require__.a;
	await new Promise((resolve, reject) => NEXT(update(reject, true, resolve)));
	await expect(load()).rejects.toThrow("error in entry");
	// the first build has no cycle, but its runtime is ready for one
	expect(__webpack_require__.a).toBe(asyncModule);
	expect(asyncModule.toString()).toContain("body = 0;");
});
