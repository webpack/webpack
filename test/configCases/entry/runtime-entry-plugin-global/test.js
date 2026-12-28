const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");

it("should run the module before a global entry's", () => {
	window.__order = [];
	require("./a.js");
	expect(window.__order).toEqual(["client", "global", "a"]);
});

it("should run it before a global entry's in the script of a page with none", () => {
	const script = /<script\b[^>]*\bsrc="?([^"\s>]+)/.exec(read("markup.html"))[1];
	window.__order = [];
	require(`./${script}`);
	expect(window.__order).toEqual(["client", "global"]);
});
