try {
	// IgnoredModule is always sideEffectFree; value use keeps it in records.
	const ignored = require("pkgs/somepackage/foo");
	void ignored;
} catch (e) {}

it("should write relative paths to records", function() {
	var fs = require("fs");
	var path = require("path");
	var content = fs.readFileSync(path.join(__dirname, "records.json"), "utf-8");

	expect(JSON.parse(content)).toMatchObject({
		chunks: {
			byName: {
				main: 792
			},
			bySource: {
				"0 main": 792
			},
			usedIds: [792]
		},
		modules: {
			byIdentifier: {
				"./test.js": "P",
				'external node-commonjs "fs"': "ac",
				'external node-commonjs "path"': "G",
				"ignored|./.|pkgs/somepackage/foo": "J"
			},
			usedIds: ["G", "J", "P", "ac"]
		}
	});
});
