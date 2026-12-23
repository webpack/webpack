import fs from "fs";
import path from "path";
import { run } from "./run.js";

it("should report the error of an entry outside of a cycle", () => {
	expect(run("no-cycle")).toEqual(["unhandled: error in no-cycle"]);
});

it("should emit the cycle handling only when a cycle exists", () => {
	const read = (name) =>
		fs.readFileSync(path.resolve(__dirname, name), "utf8");
	expect(read("no-cycle.js")).not.toContain("body = 0;");
	expect(read("../default/entry.js")).toContain("body = 0;");
});
