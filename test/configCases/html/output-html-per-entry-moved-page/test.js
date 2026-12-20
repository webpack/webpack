const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");
const CSP = 'http-equiv="Content-Security-Policy"';

it("should keep the entry's html options for a page splitChunks moved", () => {
	expect(read("split.html")).toContain(CSP);
});

it("should keep the entry's html options for a page in its dependOn parent", () => {
	expect(read("depend.html")).toContain(CSP);
});

it("should not give the options to another entry's page", () => {
	expect(read("plain.html")).not.toContain(CSP);
});
