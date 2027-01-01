import { loadA } from "./x";
import { loadB } from "./y";

it("should run modules from merged split chunks", () =>
	Promise.all([
		loadA(),
		loadB(),
		import("./c"),
		import("./d")
	]).then(([a, b, c, d]) => {
		expect(a.default).toBe("a:m1:m2");
		expect(b.default).toBe("b:m1:m2");
		expect(c.default).toBe("c:m1");
		expect(d.default).toBe("d:m2");
	}));
