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
