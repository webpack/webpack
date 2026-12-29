const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

require("./page.html");

it("should update the icon URL in a fixed-name web manifest", () => {
	const manifest = JSON.parse(
		fs.readFileSync(path.join(__dirname, "app.webmanifest"), "utf8")
	);
	const icon = fs.readFileSync(path.join(__dirname, manifest.icons[0].src), "utf8");
	expect(icon).toContain(WATCH_STEP === "0" ? "red" : "blue");
});
