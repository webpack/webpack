import { upper } from "./module";

const start = () => [
	new Worker(new URL("./worker.js", import.meta.url), {
		type: "classic",
		name: "classic"
	}),
	new Worker(new URL("./module-worker.js", import.meta.url), {
		name: "module"
	})
];
if (Math.random() < 0) start();

const read = (file) =>
	fs.readFileSync(path.join(__STATS__.outputPath, file), "utf8");

it("should keep a classic worker's code in its own script", () => {
	expect(upper("ok")).toBe("OK");
	const classic = read("classic.mjs");
	expect(classic).toContain("toUpperCase");
	expect(classic).not.toMatch(/^(\/\*{6}\/)?\s*(import|export)\s/m);
});

it("should still split a module worker's code", () => {
	expect(read("module.mjs")).toMatch(/^(\/\*{6}\/)?\s*import\s/m);
});
