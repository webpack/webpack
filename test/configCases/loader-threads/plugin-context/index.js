const fs = require("fs");
const path = require("path");

it("copies plain data a plugin put on the loader context to the thread", () => {
	expect(require("./data.txt")).toBe("data:42:thread");
});

it("reads a plugin's symbol through the main-thread loader context", () => {
	expect(require("./symbol.txt")).toBe("symbol:from-plugin:thread");
});

it("calls a plugin's function on the main thread from the loader thread", () => {
	expect(require("./function.txt")).toBe("function:from-plugin:thread");
});

it("emits a file from the loader thread through the main thread", () => {
	expect(require("./emit.txt")).toBe("emit:thread");
	expect(
		fs.readFileSync(path.join(__dirname, "emitted.txt"), "utf8").trim()
	).toBe("emit");
});
