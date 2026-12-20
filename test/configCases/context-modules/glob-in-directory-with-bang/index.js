import modules from "glob-importer";

it("should glob the importer's own directory when its name holds a '!'", () => {
	expect(modules).toEqual({ "./a.js": "a", "./b.js": "b" });
});
