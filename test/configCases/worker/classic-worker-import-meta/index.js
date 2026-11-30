import { foo } from "./preserved";

const start = () =>
	new Worker(new URL("./worker.js", import.meta.url), {
		type: "classic",
		name: "classic"
	});
if (Math.random() < 0) start();

it("should keep the native import.meta in module output", () => {
	expect(foo).toBeUndefined();
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	expect(bundle).toContain("Object.create(import.meta)");
});

it("should read a preserved import.meta without it in a classic worker", () => {
	const worker = fs.readFileSync(
		path.join(__STATS__.outputPath, "classic.bundle0.mjs"),
		"utf8"
	);
	expect(worker).not.toContain("Object.create(import.meta)");
	// only the ones the user kept as written are left, and reported
	expect(worker.match(/import\.meta/g)).toEqual(["import.meta", "import.meta"]);
});
