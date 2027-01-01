import "./x.js";
import "./y.js";

it("should keep the shared modules", async () => {
	const [a, b, c, d] = await Promise.all([
		import("./a.js"),
		import("./b.js"),
		import("./c.js"),
		import("./d.js")
	]);

	expect(a.default).toBe(c.default + d.default);
	expect(b.default).toBe(a.default);
});
