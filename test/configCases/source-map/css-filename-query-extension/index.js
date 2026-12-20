const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should write a block comment for a CSS asset whose query ends in .css", () => {
	const source = fs.readFileSync(path.join(__dirname, "style"), "utf-8");
	expect(source).toMatch(/\n\/\*# sourceMappingURL=style\.map\?b\.css\*\/$/);
});
