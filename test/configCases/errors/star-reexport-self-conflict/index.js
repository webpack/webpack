import "./app.js";
import * as core from "./core.js";
import * as utils from "./utils.js";

it("excludes a name two star exports provide, even when one re-exports itself", () => {
	expect(utils.version).toBe("format");
	expect(core.version).toBe(undefined);
	expect(Object.keys(core).sort()).toEqual(["format", "show"]);
	expect(core.show()).toBe("[x]");
});
