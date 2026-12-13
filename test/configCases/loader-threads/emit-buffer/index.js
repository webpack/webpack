it("passes a Buffer through webpack's objects on a thread", () => {
	expect(require("./asset.txt")).toEqual({ thread: true, readBuffer: true });
	const fs = __non_webpack_require__("fs");
	const path = __non_webpack_require__("path");
	expect(fs.readFileSync(path.join(__dirname, "emitted.bin"), "utf-8")).toBe(
		"emitted"
	);
});
