import { spawnSync } from "child_process";
import path from "path";

// A child process, as Jest removes the listeners for unhandled rejections.
const run = (name) => {
	const file = path.resolve(__dirname, `${name}.js`);
	const { stdout, stderr } = spawnSync(
		process.execPath,
		[
			"-e",
			`process.on("unhandledRejection", (err) => console.log("unhandled: " + err.message)); require(${JSON.stringify(file)});`
		],
		{ encoding: "utf8" }
	);
	expect(stderr).toBe("");
	return stdout.trim().split("\n");
};

it("should report the error of an entry in a cycle", () => {
	expect(run("entry")).toEqual(["unhandled: error in entry"]);
});

it("should report the error of an entry importing itself", () => {
	expect(run("self-import")).toEqual(["unhandled: error in self-import"]);
});

it("should report the error of another member of the entry's cycle once", () => {
	expect(run("member")).toEqual(["unhandled: error in member-throws"]);
});

it("should report the error of a cycle outside of the entry once", () => {
	expect(run("outside")).toEqual(["unhandled: error in entry"]);
});

it("should not report an error the importer of a cycle handles", () => {
	expect(run("dynamic-import")).toEqual(["caught: error in entry"]);
});
