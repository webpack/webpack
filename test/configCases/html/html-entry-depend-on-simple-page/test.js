const fs = require("fs");
const path = require("path");

it("should keep the runtime of a simple depended-on page", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("page.js");
	expect(files).toContain("main.js");
	expect(files).toContain("main-array.js");
	expect(files).toContain("main-chain.js");
	expect(
		fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8")
	).toContain("<h1>Simple page</h1>");

	require("./page.js");
	require("./main.js");
	require("./main-array.js");
	require("./main-chain.js");
	expect(window.__mainRan).toBe("string");
	expect(window.__arrayRan).toBe("array");
	expect(window.__chainRan).toBe("chain");
});
