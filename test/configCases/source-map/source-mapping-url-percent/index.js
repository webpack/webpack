import "./style.css";

const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");

it("should escape percent signs in relative JavaScript and CSS sourceMappingURL comments", () => {
	const js = read("main%50.js");
	const jsMatch = /\n\/\/# sourceMappingURL=([^\n]+)$/.exec(js);
	expect(jsMatch).not.toBeNull();
	expect(jsMatch[1]).toBe("../maps%2550/sub%2550/main%2550.js.map");
	expect(
		fs.existsSync(path.resolve(__dirname, decodeURIComponent(jsMatch[1])))
	).toBe(true);

	const css = read("main%50.css");
	const cssMatch = /\n\/\*# sourceMappingURL=([^\n*]+)\*\/$/.exec(css);
	expect(cssMatch).not.toBeNull();
	expect(cssMatch[1]).toBe("../maps%2550/sub%2550/main%2550.css.map");
	expect(
		fs.existsSync(path.resolve(__dirname, decodeURIComponent(cssMatch[1])))
	).toBe(true);
});

it("should escape percent signs in sourceMapFile without double-encoding publicPath or query", () => {
	const cdn = read("cdn%50.js");
	const cdnMatch = /\n\/\/# sourceMappingURL=([^\n]+)$/.exec(cdn);
	expect(cdnMatch).not.toBeNull();
	expect(cdnMatch[1]).toBe(
		"https://cdn.example.com/my%20app/sub%2550/cdn%2550.js.map?a%2A/b"
	);
});
