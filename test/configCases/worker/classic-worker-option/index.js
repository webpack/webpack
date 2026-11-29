import { startLegacy } from "./legacy-caller";

const startDefault = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "classic" });
if (Math.random() < 0) [startDefault(), startLegacy()];

it("should rewrite a classic worker to a module worker by default", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	const types = [
		...bundle.matchAll(/new Worker\(new URL\([^;]*?\{\s*type: "(\w+)"/g)
	].map((match) => match[1]);
	// the rule that preserves it covers `legacy-caller.js` alone
	expect(types.sort()).toEqual(["classic", "module"]);
});
