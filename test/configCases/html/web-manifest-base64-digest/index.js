const fs = require("fs");

it("links the manifest at the emitted path, including the Base64 slashes", () => {
	const filename = "website.2fWQIPjedAJl/Z/UpEEv+A==.webmanifest";
	expect(fs.readFileSync(`${__dirname}/page.html`, "utf8")).toContain(
		`href="${filename}"`
	);
	expect(JSON.parse(fs.readFileSync(`${__dirname}/${filename}`, "utf8"))).toEqual(
		{ name: "f" }
	);
});
