function loadDependency(dep) {
	require("./dependencies/" + dep);
}

it("should write relative dynamic-require paths to records", function() {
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
				"./dependencies/bar.js": "ae",
				"./dependencies/foo.js": "R",
				'./dependencies|sync|/^\\.\\/.*$/': "ab",
				"./test.js": "P",
				'external node-commonjs "fs"': "ac",
				'external node-commonjs "path"': "G"
			},
			usedIds: ["G", "P", "R", "ab", "ac", "ae"]
		}
	});
});
