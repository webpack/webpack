import { spawnSync } from "child_process";
import { resolve } from "path";

const run = (name) => {
	const file = JSON.stringify(resolve(__dirname, `${name}.js`));
	return spawnSync(
		process.execPath,
		// Deno reads a `.js` file as an ES module, which has no `require`.
		process.versions.deno
			? [
					"eval",
					`import { createRequire } from "node:module"; createRequire(${file})(${file});`
				]
			: ["-e", `require(${file})`],
		{ encoding: "utf8" }
	);
};

it("should report the error of an entry its own import imports back", () => {
	const { stdout, stderr } = run("direct");
	expect(stderr).toContain("direct entry failed");
	expect(stdout).toBe("");
});

it("should report the error of an entry in a longer import cycle", () => {
	const { stdout, stderr } = run("transitive");
	expect(stderr).toContain("transitive entry failed");
	expect(stdout).toBe("");
});

it("should not report a cycle's error the importer of the cycle handles", () => {
	const { stdout, stderr } = run("handled-cycle");
	expect(stdout.trim()).toBe("handled: cycle failed");
	expect(stderr).not.toContain("cycle failed");
});

it("should not report a dependency's error the importer handles", () => {
	const { stdout, stderr } = run("handled-leaf");
	expect(stdout.trim()).toBe("handled: leaf failed");
	expect(stderr).not.toContain("leaf failed");
});

it("should not report the error of a member that fails before its cycle awaits", () => {
	const { stdout, stderr } = run("handled-member");
	expect(stdout.trim()).toBe("handled: member failed");
	expect(stderr).not.toContain("member failed");
});
