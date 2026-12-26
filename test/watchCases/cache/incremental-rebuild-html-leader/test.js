"use strict";

const fs = require("fs");
const path = require("path");

it("should emit the page", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf8");
	expect(page).toContain("Page");
});
