import { spawnSync } from "child_process";
import path from "path";

// A child process, as Jest removes the listeners for unhandled rejections.
export const run = (name) => {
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
