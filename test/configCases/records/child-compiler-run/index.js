it("should write the child's records into the parent's records file", () => {
	const fs = require("fs");
	const path = require("path");
	const records = JSON.parse(
		fs.readFileSync(path.join(__dirname, "records.json"), "utf8")
	);
	expect(Object.keys(records.ChildRunPlugin[0].modules.byIdentifier)).toEqual([
		"./child.js"
	]);
});
