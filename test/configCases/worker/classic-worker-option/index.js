import { startLegacy, startLegacyAsModule } from "./legacy-caller";

// the last `type` is known only at runtime, so the worker isn't kept classic
const startDynamic = (kind) =>
	new Worker(
		/* webpackChunkName: "dynamic", webpackClassicWorker: "preserve" */
		new URL("./worker.js?dynamic", import.meta.url),
		{ type: "classic", type: kind }
	);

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
	new Worker(
		/* webpackChunkName: "quoted", webpackClassicWorker: "preserve" */
		new URL("./worker.js?quoted", import.meta.url),
		{ "type": "classic" }
	),
	new Worker(new URL("./worker.js?keys", import.meta.url), {
		// both values are walked, though only the last `name` is the option
		name: new URL("./first.txt", import.meta.url).href,
		name: "keys",
		"__proto__": new URL("./proto.txt", import.meta.url).href,
		type: "classic"
	}),
	startDynamic("module"),
	startLegacy(),
	startLegacyAsModule()
];
if (Math.random() < 0) start();

it("should pick each worker's type from the option and its comment", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	const workerRegExp =
		/new Worker\([^;]*?(?:worker import \*\/ |URL\()["'`]\.\/([^"'`.]+)[^;]*?(\{[^}]*\})/g;
	const types = {};
	let match;
	while ((match = workerRegExp.exec(bundle)) !== null) {
		// the last `type` in the options is the one the worker gets
		const found = match[2].match(/["'`]?type["'`]?:\s*["'`]\w+["'`]/g);
		types[match[1]] = /(\w+)["'`]$/.exec(found[found.length - 1])[1];
	}
	expect(types).toEqual({
		default: "module",
		comment: "classic",
		invalid: "module",
		quoted: "classic",
		keys: "module",
		dynamic: "module",
		legacy: "classic",
		"legacy-as-module": "module"
	});
});

it("should walk every worker option value", () => {
	const files = fs.readdirSync(__STATS__.outputPath);
	expect(files).toContain("first.txt");
	expect(files).toContain("proto.txt");
});
