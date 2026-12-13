const fs = require("fs");
const path = require("path");

// a minimizer moves the banners into a license file beside the bundle
const read = (file) =>
	fs.readFileSync(file, "utf-8") +
	(process.env.WEBPACK_TEST_MINIMIZE
		? `\n${fs.readFileSync(`${file}.LICENSE.txt`, "utf-8")}`
		: "");

it("should contain banner in bundle0 chunk", () => {
	const source = read(__filename);
	expect(source).toMatch("A test value");
	expect(source).toMatch("banner is a string");
	expect(source).toMatch("banner is a function");
	expect(source).toMatch("/*!\n * multiline\n * banner\n * bundle0\n */");
	expect(source).toMatch(
		"/*!\n * trim trailing whitespace\n *\n * trailing whitespace\n */"
	);
	expect(source).toMatch(
		"/*!\n * trim trailing whitespace\n *\n * no trailing whitespace\n */"
	);
	expect(source).not.toMatch(new RegExp("^/*! A test value in single file */$"));
	expect(source).not.toMatch(new RegExp("^/*! Match test file */$"));
	expect(source.split("\n")).toContain("/*! Match each filename */");
	expect(source.split("\n")).not.toContain("/*! Match glob */");
});

it("should not contain banner in vendors chunk", () => {
	const source = read(path.join(__dirname, "vendors.js"));
	expect(source).not.toMatch("/*! A test value */");
	expect(source).toMatch("/*! A test value in single file */");
	expect(source).toMatch("/*! Match test file */");
	expect(source.split("\n")).toContain("/*! Match each filename */");
	expect(source.split("\n")).toContain("/*! Match glob */");
});

if (Math.random() < 0) require("./test.js");
