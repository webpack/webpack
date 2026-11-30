const fs = require("fs");
const path = require("path");

it("should keep a '\\' in a copied file's name on POSIX", () => {
	expect(
		fs.readFileSync(
			path.resolve(__dirname, "nested/deep/..\\escaped.txt"),
			"utf-8"
		)
	).toBe("escaped");
	expect(fs.existsSync(path.resolve(__dirname, "nested/escaped.txt"))).toBe(
		false
	);
});
