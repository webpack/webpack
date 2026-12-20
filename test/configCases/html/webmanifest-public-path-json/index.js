import fs from "fs";
import path from "path";
import "./page.html";

it("should write the icon URLs of a web manifest as JSON strings", () => {
	const file = fs
		.readdirSync(__dirname)
		.find((name) => name.endsWith(".webmanifest"));
	const manifest = JSON.parse(
		fs.readFileSync(path.join(__dirname, file), "utf-8")
	);
	expect(manifest.icons[0].src).toMatch(
		/^https:\/\/cdn\.example\/a\\b&c'"<d>\/[0-9a-f]+\.png$/
	);
});
