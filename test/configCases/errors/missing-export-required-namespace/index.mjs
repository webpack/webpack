import { wrapper } from "./barrel.mjs";
import { namespace } from "./lib.js";

it("should report a missing export of a namespace that CommonJS modules pass on", () => {
	expect(namespace.port).toBe(80);
	expect(namespace.missing).toBeUndefined();
	expect(wrapper.default.missing).toBeUndefined();
});
