const fs = require("node:fs");
const path = require("node:path");

const load = (english) =>
	import(/* webpackChunkName: "locale-[request]" */ english ? "./en.js" : "./fr.js");

it("uses separate named chunks for both conditional import branches", async () => {
	expect(fs.existsSync(path.join(__dirname, "locale-en-js.js"))).toBe(true);
	expect(fs.existsSync(path.join(__dirname, "locale-fr-js.js"))).toBe(true);
	expect((await load(true)).default).toBe("en");
	expect((await load(false)).default).toBe("fr");
});
