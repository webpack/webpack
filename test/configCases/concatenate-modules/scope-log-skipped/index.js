import { esm } from "./esm";
import sloppy from "./sloppy";
import strict from "./strict";

it("should run every module", () => {
	expect(esm).toBe("esm");
	expect(typeof sloppy).toBe("function");
	expect(strict).toBe("strict");
});
