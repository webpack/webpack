import "./style.css";

const fs = require("fs");
const path = require("path");

// the comment ends the file, after this test's own source
const commentOf = (file) => {
	const source = fs.readFileSync(path.join(__dirname, file), "utf-8");
	const marker = "# sourceMappingURL=";
	const start = source.lastIndexOf(marker) + marker.length;
	return source.slice(start).split(/\s|\*\//)[0];
};

it("should escape `%` in the source map url of a script and a stylesheet", () => {
	expect(commentOf(SCRIPT)).toBe(EXPECTED_SCRIPT_MAP_URL);
	expect(commentOf(STYLESHEET)).toBe(EXPECTED_STYLESHEET_MAP_URL);
	expect(fs.existsSync(path.join(__dirname, `${SCRIPT}.map`))).toBe(true);
	expect(fs.existsSync(path.join(__dirname, `${STYLESHEET}.map`))).toBe(true);
});
