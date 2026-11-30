import { a } from "./a.js";

it("should let a var in a class static block shadow an import", () => {
	let value;
	class C {
		static {
			var a = "LOCAL";
			value = a;
		}
	}
	expect(C).toBeDefined();
	expect(value).toBe("LOCAL");
	expect(a).toBe("IMPORTED");
});

it("should let a var in a class static block shadow require", () => {
	let value;
	class C {
		static {
			var require = (request) => `local ${request}`;
			value = require("./a.js");
		}
	}
	expect(C).toBeDefined();
	expect(value).toBe("local ./a.js");
});

it("should keep a function in a block of a class static block in that block", () => {
	expect(require("./sloppy.js")).toBe("ONLY");
});
