import fs from "fs";
import path from "path";
import { run } from "./run.js";

it("should report the error of an entry outside of a cycle", () => {
	expect(run("no-cycle")).toEqual(["unhandled: error in no-cycle"]);
});

it("should emit the cycle handling only when a cycle exists", () => {
	const read = (name) =>
		fs.readFileSync(path.resolve(__dirname, name), "utf8");
	// `body || promise["catch"](`, or its minimized form
	const guardedCatch = /\|\|\s*\w+(?:\["catch"\]|\.catch)\(/;
	expect(read("no-cycle.js")).not.toMatch(guardedCatch);
	expect(read("../default/entry.js")).toMatch(guardedCatch);
});
