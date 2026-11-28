const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should keep the condition of a cycle on another path that is found last", () => {
	const css = fs.readFileSync(path.join(__dirname, "c.css"), "utf-8");
	expect(css.match(/\.a \{/g)).toHaveLength(1);
	expect(css).toMatch(/@media screen \{\s*\.a \{/);
});
