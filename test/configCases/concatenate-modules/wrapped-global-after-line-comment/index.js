import { local } from "./a.js";

const value = 1;

it("should not rename a local to a global read after a line comment ending in a period", () => {
	globalThis.index_value = { read: (callback) => callback("GLOBAL") };
	try {
		expect(local).toBe("LOCAL");
		expect(value).toBe(1);
		if (Math.random() < 2) expect(require("./b.js").read()).toBe("GLOBAL");
	} finally {
		delete globalThis.index_value;
	}
});
