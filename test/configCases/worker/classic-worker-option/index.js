import { startLegacy, startLegacyAsModule } from "./legacy-caller";

const start = () => [
	// no comment at all
	new Worker(new URL("./worker.js?default", import.meta.url), {
		name: "default",
		type: "classic"
	}),
	new Worker(
		/* webpackChunkName: "comment", webpackClassicWorker: "preserve" */
		new URL("./worker.js?comment", import.meta.url),
		{ type: "classic" }
	),
	new Worker(
		/* webpackChunkName: "invalid", webpackClassicWorker: "script" */
		new URL("./worker.js?invalid", import.meta.url),
		{ type: "classic" }
	),
	startLegacy(),
	startLegacyAsModule()
];
if (Math.random() < 0) start();

it("should pick each worker's type from the option and its comment", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	const types = Object.fromEntries(
		[
			...bundle.matchAll(
				/new Worker\([^;]*?worker import \*\/ "\.\/([^".]+)[^;]*?type: "(\w+)"/g
			)
		].map((match) => [match[1], match[2]])
	);
	expect(types).toEqual({
		default: "module",
		comment: "classic",
		invalid: "module",
		legacy: "classic",
		"legacy-as-module": "module"
	});
});
