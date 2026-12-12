import fs from "fs";
import path from "path";

it("should write one map for assets differing only by query", () => {
	const a = new URL("./style.css?a", import.meta.url);
	const b = new URL("./style.css?b", import.meta.url);
	expect(a.search).toBe("?a");
	expect(b.search).toBe("?b");
	expect(a.pathname).toBe(b.pathname);

	const file = path.join(__dirname, path.basename(a.pathname));
	const css = fs.readFileSync(file, "utf8");
	expect(css.match(/sourceMappingURL=/g)).toHaveLength(1);
	const [, url] = /sourceMappingURL=([^\s*]+)/.exec(css);
	const map = JSON.parse(
		fs.readFileSync(path.join(__dirname, url.replace(/[?#].*/, "")), "utf8")
	);
	expect(map.sourcesContent[0]).toContain("color");
});
