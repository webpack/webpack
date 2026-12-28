const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");

it("should run each module once, before the entry point's own", () => {
	require("./a.js");
	expect(window.__many).toEqual(["client", "other-client", "a"]);
});

it("should leave a module out of the script a page refusing it gets", () => {
	const script = /<script\b[^>]*\bsrc="?([^"\s>]+)/.exec(read("markup.html"))[1];
	window.__many = [];
	require(`./${script}`);
	expect(window.__many).toEqual(["client"]);
});

it("should run the modules in a page a script depends on, holding its runtime", () => {
	expect(read("held.js")).toContain('__webpack_require__("./client.js")');
	expect(read("held.js")).toContain('__webpack_require__("./other/client.js")');
	expect(read("uses-held.js")).not.toContain("./client.js");
	expect(/<script\b[^>]*\bsrc="?([^"\s>]+)/.exec(read("held.html"))[1]).toBe(
		"held.js"
	);
});

it("should follow a script's dependOn through a page to the runtime it runs on", () => {
	expect(read("root.js")).toContain('__webpack_require__("./client.js")');
	expect(read("chained.js")).not.toContain("./client.js");
});

it("should run the modules in an HTML entry point asking for exports", () => {
	const source = read("library.js");
	const client = source.indexOf('__webpack_require__("./client.js")');
	expect(client).toBeGreaterThan(-1);
	expect(client).toBeLessThan(
		source.indexOf('__webpack_require__("./library.html")')
	);
});
