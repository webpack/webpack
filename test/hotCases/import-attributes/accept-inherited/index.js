import text from "./snippet.js" with { type: "text" };
import value from "./value.js";

const loadValueAsText = () => import("./value.js", { with: { type: "text" } });

it("should accept a request by the attributes the module imports it with", (done) => {
	expect(typeof loadValueAsText).toBe("function");
	expect(text).toContain("snippet 1");
	expect(value).toBe(1);
	module.hot.accept(["./snippet.js", "./value.js"], () => {
		expect(text).toContain("snippet 2");
		expect(value).toBe(2);
		done();
	});
	NEXT(require("../../update")(done));
});
