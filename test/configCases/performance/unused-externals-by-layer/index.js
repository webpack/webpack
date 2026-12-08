const fs = require("fs");
const os = require("os");
const path = require("path");
const shared = require("shared");
const other = require("./other");

it("should resolve externals across normal, object byLayer, and function byLayer configs", () => {
	expect(typeof fs.existsSync).toBe("function");
	expect(typeof os.platform).toBe("function");
	expect(typeof path.join).toBe("function");
	expect(shared).toBe(os);
	expect(typeof other.parse).toBe("function");
	expect(other.shared).toBe(os);
});
