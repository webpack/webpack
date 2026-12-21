const fs = require("fs");
const path = require("path");

it("should keep the runtime of a simple depended-on page", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("page.js");
	expect(files).toContain("main.js");
	expect(files).toContain("main-array.js");
	expect(files).toContain("main-chain.js");
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	expect(page).toContain("<h1>Simple page</h1>");
	// The kept runtime holds `page.js`, so the page's own script takes another name.
	const script = page.match(/<script\b[^>]*\bsrc="?([^"\s>]+)/);
	expect(script).not.toBeNull();
	expect(script[1]).not.toBe("page.js");
	require(`./${script[1]}`);
	expect(window.__pageScriptRan).toBe(true);

	require("./page.js");
	require("./main.js");
	require("./main-array.js");
	require("./main-chain.js");
	expect(window.__mainRan).toBe("string");
	expect(window.__arrayRan).toBe("array");
	expect(window.__chainRan).toBe("chain");
});
